
const baseUrl = process.env.BASE_URL;
export async function GET() {
    
    try {
      const response = await fetch(`${baseUrl}/users`);
      const result = await response.json();
      return new Response(JSON.stringify(result), {
        status: 200,
      });
    } catch (error) {
      return new Response((error as Error).message, {
        status: 500,
      });
    }
  }



  export async function POST(request: Request) {

  const { firstName, lastName, age } = await request.json();
  if (!firstName || !lastName || !age) {
    return new Response('Missing required fields: firstName, lastName, age', {
      status: 400,
    });
  }
  try {
    const response = await fetch(`${baseUrl}/users/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ firstName, lastName, age }),
    });
    if (!response.ok) {
      const errorMessage = await response.text();
      return new Response(`Failed to create user: ${errorMessage}`, {
        status: response.status,
      });
    }
    const result = await response.json();
    return new Response(JSON.stringify(result), {
      status: 201,
      statusText: "User created successfully",
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response((error as Error).message, {
      status: 500,
    });
  }
}