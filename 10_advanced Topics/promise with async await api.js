// Async function to fetch data from an API
async function consumeAPI() {
  try {
    // Using fetch to make an API call
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1'); // Replace with your API URL

    if (!response.ok) {
      // If the response is not OK, throw an error
      throw new Error('Failed to fetch data');
    }

    // Parse the JSON response from the API
    const data = await response.json();

    // Log the data from the API
    console.log(data);  // Log the full response
    console.log(`Title: ${data.title}`);  // Log the title
    console.log(`Body: ${data.body}`);    // Log the body
  } catch (error) {
    console.log(error);  // Catch and log any error
  }
}

// Call the async function to trigger the fetch
consumeAPI();
