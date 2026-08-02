// ── Basic example — Keel Identity TypeScript SDK ──────────────
//
// Run with:
//   npx tsx examples/basic.ts
//
// Set env vars:
//   KEEL_IDENTITY_URL  (default: http://localhost:8080)
//   KEEL_API_KEY       (optional; falls back to session token)
//   KEEL_SESSION_TOKEN
import { Client, register, getCurrentUser, createTeam, createApiKey, listPermissions, health, isMfaRequired } from "../src/index.js";
async function main() {
    const baseURL = process.env.KEEL_IDENTITY_URL ?? "http://localhost:8080";
    const apiKey = process.env.KEEL_API_KEY;
    let client;
    if (apiKey) {
        client = new Client({ baseURL, auth: { type: "apiKey", key: apiKey } });
    }
    else {
        const sessionToken = process.env.KEEL_SESSION_TOKEN ?? "";
        client = new Client({ baseURL, auth: { type: "sessionToken", token: sessionToken } });
    }
    // ── Register a new org + user ────────────────────────────
    const [reg, regErr] = await register(client, {
        orgName: "Acme Corp",
        orgSlug: "acme-corp",
        email: "admin@acme.example.com",
        password: "Str0ng!P@ssw0rd",
        displayName: "Acme Admin",
        locale: "en-PH",
    });
    if (regErr) {
        if (regErr.is("conflict")) {
            console.log("Organization already exists, continuing...");
        }
        else {
            console.error("Registration failed:", regErr.toString());
        }
    }
    else {
        console.log(`Registered! Org: ${reg.org.name} (${reg.org.id}), User: ${reg.user.email}`);
        client.setOrgId(reg.org.id);
    }
    // ── Get current user ─────────────────────────────────────
    const [user, userErr] = await getCurrentUser(client);
    if (userErr) {
        console.error("Get current user:", userErr.toString());
    }
    else {
        console.log(`Current user: ${user.displayName} <${user.email}>`);
    }
    // ── Create a team ────────────────────────────────────────
    const [team, teamErr] = await createTeam(client, client.getOrgId(), {
        name: "Engineering",
        description: "Engineering team members",
    });
    if (teamErr) {
        if (!teamErr.is("conflict")) {
            console.error("Create team:", teamErr.toString());
        }
    }
    else {
        console.log(`Created team: ${team.name} (${team.id})`);
    }
    // ── Create an API key ────────────────────────────────────
    const [key, keyErr] = await createApiKey(client, client.getOrgId(), {
        name: "CI/CD Pipeline",
        permissions: ["read:secrets", "read:users"],
    });
    if (keyErr) {
        console.error("Create API key:", keyErr.toString());
    }
    else {
        console.log(`Created API key: ${key.name} — Key: ${key.key} (save this!)`);
    }
    // ── List permissions ─────────────────────────────────────
    const [perms, permsErr] = await listPermissions(client);
    if (permsErr) {
        console.error("List permissions:", permsErr.toString());
    }
    else {
        console.log(`Available permissions: ${perms.length}`);
    }
    // ── Health check ─────────────────────────────────────────
    const [h, hErr] = await health(client);
    if (hErr) {
        console.error("Health check:", hErr.toString());
    }
    else {
        console.log(`Health: ${h.status}`);
    }
    console.log("Done!");
}
main().catch(console.error);
//# sourceMappingURL=basic.js.map