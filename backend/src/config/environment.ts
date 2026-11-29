export function validateEnvironment(environment: Record<string, unknown>) {
  const secret = typeof environment.JWT_SECRET === "string" ? environment.JWT_SECRET : "";
  if (secret.length < 32) {
    throw new Error("JWT_SECRET must be set to a secret of at least 32 characters.");
  }

  const isProduction = environment.NODE_ENV === "production";
  const originsValue = environment.FRONTEND_ORIGINS;
  const origins =
    typeof originsValue === "string"
      ? originsValue.split(",").map((origin) => origin.trim()).filter(Boolean)
      : [];

  if (isProduction && origins.length === 0) {
    throw new Error("FRONTEND_ORIGINS must list the allowed web app origins in production.");
  }

  const port = Number(environment.PORT ?? 3001);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port.");
  }

  return {
    ...environment,
    PORT: port,
    FRONTEND_ORIGINS: origins.length > 0 ? origins.join(",") : "http://localhost:3000",
  };
}
