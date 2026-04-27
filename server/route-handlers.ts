export async function getAnalyticsData(): Promise<Response> {
    try {
        if (!import.meta.env.TINYBIRD_API) {
            throw new Error("TINYBIRD_API is not defined");
        }
        let url = new URL(import.meta.env.TINYBIRD_API);
        let response = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${import.meta.env.TINYBIRD_API_KEY}`,
            }
        });

        return new Response(response.body);
    } catch (error) {
        return new Response(`Error fetching analytics data`, { status: 500 });
    }
}

export function getStreamBigData(): Response {
    try {
    const chunks = 20;
    const chunkSize = 1024;
    const delayMs = 200;
    const encoder = new TextEncoder();

    const body = new ReadableStream<Uint8Array>({
        async start(controller) {
            for (let i = 0; i < chunks; i++) {
                const payload = `chunk ${i + 1}/${chunks}: ${"x".repeat(chunkSize)}\n`;
                controller.enqueue(encoder.encode(payload));
                await Bun.sleep(delayMs);
            }
            controller.close();
        },
    });

    return new Response(body, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
        },
    });
    } catch (error) {
        return new Response(`Error streaming big data`, { status: 500 });
    }
}