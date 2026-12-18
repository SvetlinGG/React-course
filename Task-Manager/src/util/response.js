const apiKey = '14f9fa13-9360-48a7-9c25-7748c406ecfa';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Test whether the API is running
    if (url.pathname === "/api/health" && request.method === "GET") {
      try {
        await env.DB.prepare("SELECT 1").first();

        return Response.json({
          success: true,
          message: "API and D1 database are connected!"
        });
      } catch (error) {
        return Response.json(
          { success: false, message: "Database connection failed" },
          { status: 500 }
        );
      }
    }

    return Response.json(
      { error: "Endpoint not found" },
      { status: 404 }
    );
  }
};