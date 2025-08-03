import { NextResponse } from "next/server"

export async function GET() {
  const testEndpoint = "https://1ylh6scw41.execute-api.us-east-1.amazonaws.com/default/dummyfunction"

  const tests = [
    {
      name: "Basic fetch test",
      test: async () => {
        const response = await fetch(testEndpoint, { signal: AbortSignal.timeout(5000) })
        return { success: response.ok, status: response.status, statusText: response.statusText }
      },
    },
    {
      name: "Simple GET request",
      test: async () => {
        const response = await fetch(testEndpoint, {
          method: "GET",
          signal: AbortSignal.timeout(8000),
        })
        const text = await response.text()
        return {
          success: response.ok,
          status: response.status,
          responseLength: text.length,
          isJson: text.startsWith("{") || text.startsWith("["),
        }
      },
    },
    {
      name: "Headers test",
      test: async () => {
        const response = await fetch(testEndpoint, {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          signal: AbortSignal.timeout(8000),
        })
        return {
          success: response.ok,
          headers: Object.fromEntries(response.headers.entries()),
        }
      },
    },
  ]

  const results = []

  for (const testCase of tests) {
    try {
      const result = await testCase.test()
      results.push({
        name: testCase.name,
        success: true,
        ...result,
      })
    } catch (error) {
      results.push({
        name: testCase.name,
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        errorType: error?.constructor?.name,
      })
    }
  }

  return NextResponse.json({
    success: true,
    endpoint: testEndpoint,
    tests: results,
    environment: {
      nodeVersion: process.version,
      platform: process.platform,
      vercelEnv: process.env.VERCEL_ENV,
      region: process.env.VERCEL_REGION,
    },
    timestamp: new Date().toISOString(),
  })
}
