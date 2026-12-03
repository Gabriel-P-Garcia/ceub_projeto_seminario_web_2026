type RouteContext = {
  params: Promise<{ path: string[] }>;
};

async function proxy(request: Request, { params }: RouteContext) {
  const apiServerUrl =
    process.env.API_SERVER_URL ??
    (process.env.NODE_ENV === "development" ? "http://localhost:3001" : undefined);

  if (!apiServerUrl) {
    return Response.json(
      { message: "API_SERVER_URL is not configured." },
      { status: 503 },
    );
  }

  const { path } = await params;
  const requestUrl = new URL(request.url);
  const upstreamUrl = new URL(
    `/api/v1/${path.map(encodeURIComponent).join("/")}${requestUrl.search}`,
    apiServerUrl,
  );
  const headers = new Headers(request.headers);
  headers.set("origin", requestUrl.origin);
  headers.delete("host");
  headers.delete("content-length");

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  let upstream: Response;
  try {
    upstream = await fetch(upstreamUrl, {
      method: request.method,
      headers,
      body: hasBody ? await request.arrayBuffer() : undefined,
      cache: "no-store",
      redirect: "manual",
    });
  } catch (error) {
    console.error("The API proxy could not reach the configured server.", error);
    return Response.json(
      { message: "Não foi possível conectar à API configurada." },
      { status: 502 },
    );
  }
  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.delete("content-length");
  responseHeaders.delete("content-encoding");

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}

export const GET = proxy;
export const POST = proxy;
export const DELETE = proxy;
export const OPTIONS = proxy;
