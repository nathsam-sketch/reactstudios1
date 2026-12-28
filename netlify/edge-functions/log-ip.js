export default async (request, context) => {
    const ip = context.ip || "Unavailable";
    const country = context.geo?.country?.code || "Unknown";
    const city = context.geo?.city || "Unknown";
    const browser = request.headers.get("user-agent") || "Unknown";

    console.log(
      `[CLASSROOM DEMO] IP: ${ip} | Approx. location: ${city}, ${country} | Browser: ${browser}`
    );

  return context.next();
};

export const config = {
  path: "/*"
};
