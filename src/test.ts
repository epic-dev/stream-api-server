document
    .getElementById("fetch-data")
    ?.addEventListener("click", async () => {
        const ul = document.getElementById("analytics-data");
        for await (const chunk of fetchData("analytics")) {
            const li = document.createElement("li");
            li.textContent = chunk
            ul?.appendChild(li);
        }
    });
document
    .getElementById("fetch-stream")
    ?.addEventListener("click", async () => {
        const el = document.getElementById("stream-data")!;
        for await ( const text of (await fetchDataStream("stream")).values()) {
            el.textContent += text;
        }
    });

async function* fetchData(uri: string) {
    const response = await fetch(`/api/${uri}`);
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();

    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) return;
            yield decoder.decode(value, { stream: true });
        }
    } finally {
        reader.releaseLock();
    }
}

async function fetchDataStream(uri: string) {
    const response = await fetch(`/api/${uri}`);
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();

    return new ReadableStream<string>({
        async start(controller) {
            try {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    const decoded = decoder.decode(value, { stream: true });
                    const replaced = decoded.replaceAll('x', '.')
                    controller.enqueue(replaced);
                }
            } finally {
                reader.releaseLock();
                controller.close();
            }
        }
    });
}