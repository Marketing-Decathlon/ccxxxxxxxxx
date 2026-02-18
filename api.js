exports.handler = async function(event) {

  let body = {};

  if (event.body) {
    body = JSON.parse(event.body);
  }

  if (!body.action) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "API OK" })
    };
  }

  const response = await fetch(
    "https://script.google.com/macros/s/AKfycbw5ucuY08u6arKrreBVoq35xuwB4bOfqD1p0FZGWxBlPjjhn_73Tlwr4TSbMGH9LNJw/exec",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    }
  );

  const data = await response.text(); // important

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json"
    },
    body: data
  };
};
