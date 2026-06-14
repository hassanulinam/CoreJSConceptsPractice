async function testStreaming() {
  const response = await fetch("/api/stream");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    const chunk = decoder.decode(value);
    console.log(chunk);
  }
}
