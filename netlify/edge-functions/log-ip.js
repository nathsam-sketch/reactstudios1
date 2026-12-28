export default async (request, context) => {
  const cookies = request.headers.get("cookie") || "";
  const consentGiven = cookies.split(";").some(
    (cookie) => cookie.trim() === "demo-consent=1"
  );

  // Only log connection metadata after the visitor opts in on the page.
  if (consentGiven) {
    const ip = context.ip || "Unavailable";
    const country = context.geo?.country?.code || "Unknown";
    const city = context.geo?.city || "Unknown";
    const browser = request.headers.get("user-agent") || "Unknown";

    console.log(
      `[CLASSROOM DEMO] IP: ${ip} | Approx. location: ${city}, ${country} | Browser: ${browser}`
    );
  }

  return context.next();
};

export const config = {
  path: "/*"
};
