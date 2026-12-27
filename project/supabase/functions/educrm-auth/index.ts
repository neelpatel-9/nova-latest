const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

type Role = "Counsellor" | "Team lead" | "Manager";

type DemoAccount = {
  email: string;
  password: string;
  name: string;
  role: Role;
};

const accounts: DemoAccount[] = [
  { email: "aditi.rao@educrm.demo", password: "12345678", name: "Aditi Rao", role: "Counsellor" },
  { email: "riya.kapoor@educrm.demo", password: "12345678", name: "Riya Kapoor", role: "Team lead" },
  { email: "nikhil.menon@educrm.demo", password: "12345678", name: "Nikhil Menon", role: "Manager" },
];

const json = (body: Record<string, unknown>, status = 200) => new Response(
  JSON.stringify(body),
  { status, headers: { ...corsHeaders, "Content-Type": "application/json" } },
);

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (request.method !== "POST") {
      return json({ error: "Request not supported" }, 405);
    }

    const body = await request.json() as {
      step?: "password" | "otp";
      email?: string;
      password?: string;
      otp?: string;
      network?: "office" | "hotspot";
      deviceId?: string;
    };

    if (body.network !== "office" || body.deviceId !== "EDU-LT-204") {
      return json({ error: "This workspace opens only from the office network on a registered device." }, 403);
    }

    const email = body.email?.trim().toLowerCase() ?? "";
    const account = accounts.find((candidate) => candidate.email === email);

    if (body.step === "password") {
      if (!account || body.password !== account.password) {
        return json({ error: "Email or password is incorrect." }, 401);
      }

      return json({ ok: true, next: "otp" });
    }

    if (body.step === "otp") {
      if (!account || body.password !== account.password || body.otp !== "123456") {
        return json({ error: "OTP is incorrect." }, 401);
      }

      return json({
        ok: true,
        sessionId: crypto.randomUUID(),
        user: { name: account.name, email: account.email, role: account.role },
      });
    }

    return json({ error: "Request not supported" }, 400);
  } catch {
    return json({ error: "We could not complete sign in. Please try again." }, 500);
  }
});
