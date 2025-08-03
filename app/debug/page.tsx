"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { testApiConnection, fetchCareBotData } from "@/lib/api"
import { CheckCircle, XCircle, Eye, Database } from "lucide-react"

export default function DebugPage() {
  const [testResult, setTestResult] = useState<any>(null)
  const [fetchResult, setFetchResult] = useState<any>(null)
  const [rawDataResult, setRawDataResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const runApiTest = async () => {
    setLoading(true)
    try {
      const result = await testApiConnection()
      setTestResult(result)
    } catch (error) {
      setTestResult({ success: false, error: error instanceof Error ? error.message : "Unknown error" })
    }
    setLoading(false)
  }

  const runDataFetch = async () => {
    setLoading(true)
    try {
      const result = await fetchCareBotData()
      setFetchResult(result)
    } catch (error) {
      setFetchResult({ data: null, info: { error: error instanceof Error ? error.message : "Unknown error" } })
    }
    setLoading(false)
  }

  const fetchRawData = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/carebot-data?raw=true")
      const result = await response.json()
      setRawDataResult(result)
    } catch (error) {
      setRawDataResult({ success: false, error: error instanceof Error ? error.message : "Unknown error" })
    }
    setLoading(false)
  }

  const getTestIcon = (success: boolean) => {
    return success ? <CheckCircle className="w-4 h-4 text-green-600" /> : <XCircle className="w-4 h-4 text-red-600" />
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">CareBot API Debug & Analysis</h1>
          <p className="text-gray-600 mt-1">Comprehensive API testing and data format analysis</p>
        </div>

        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertTitle>CORS Configured Successfully!</AlertTitle>
          <AlertDescription>
            Great! Since CORS is working and Postman shows success, let's analyze your API response format to ensure
            proper data mapping.
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="tests" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="tests">API Tests</TabsTrigger>
            <TabsTrigger value="raw-data">Raw Data</TabsTrigger>
            <TabsTrigger value="processed">Processed Data</TabsTrigger>
            <TabsTrigger value="guide">Troubleshooting</TabsTrigger>
          </TabsList>

          <TabsContent value="tests" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Connection Test</CardTitle>
                  <CardDescription>Test basic connectivity and CORS</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button onClick={runApiTest} disabled={loading} className="w-full">
                    {loading ? "Testing..." : "Test Connection"}
                  </Button>

                  {testResult && (
                    <div className="space-y-4">
                      <Badge variant={testResult.success ? "default" : "destructive"}>
                        {testResult.success ? "Connection OK" : "Connection Failed"}
                      </Badge>

                      {testResult.tests && (
                        <div className="space-y-2">
                          {testResult.tests.map((test: any, index: number) => (
                            <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                              {getTestIcon(test.success)}
                              <span className="text-sm">{test.name}</span>
                              <Badge variant={test.success ? "default" : "destructive"} className="text-xs">
                                {test.success ? "Pass" : "Fail"}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Processing Test</CardTitle>
                  <CardDescription>Test the complete data pipeline</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button onClick={runDataFetch} disabled={loading} className="w-full">
                    {loading ? "Processing..." : "Test Data Processing"}
                  </Button>

                  {fetchResult && (
                    <div className="space-y-2">
                      <Badge variant={fetchResult.data ? "default" : "destructive"}>
                        {fetchResult.data ? "Data Processed" : "Processing Failed"}
                      </Badge>

                      {fetchResult.info && (
                        <div className="text-sm space-y-1">
                          <div>
                            <strong>Source:</strong> {fetchResult.info.source}
                          </div>
                          {fetchResult.info.message && (
                            <div>
                              <strong>Message:</strong> {fetchResult.info.message}
                            </div>
                          )}
                          {fetchResult.info.isLiveData !== undefined && (
                            <div>
                              <strong>Live Data:</strong> {fetchResult.info.isLiveData ? "Yes" : "No"}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="raw-data" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Raw API Response
                </CardTitle>
                <CardDescription>View the exact data your API returns to understand the format</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button onClick={fetchRawData} disabled={loading} className="w-full">
                  {loading ? "Fetching..." : "Fetch Raw Data"}
                </Button>

                {rawDataResult && (
                  <div className="space-y-4">
                    <Badge variant={rawDataResult.success ? "default" : "destructive"}>
                      {rawDataResult.success ? "Raw Data Retrieved" : "Failed"}
                    </Badge>

                    {rawDataResult.rawData && (
                      <div>
                        <h4 className="font-medium mb-2">Your API Response Structure:</h4>
                        <pre className="text-xs bg-gray-900 text-green-400 p-4 rounded overflow-auto max-h-96 border">
                          {JSON.stringify(rawDataResult.rawData, null, 2)}
                        </pre>
                      </div>
                    )}

                    {rawDataResult.responseText && (
                      <div>
                        <h4 className="font-medium mb-2">Raw Response Text:</h4>
                        <pre className="text-xs bg-gray-100 p-3 rounded overflow-auto max-h-32">
                          {rawDataResult.responseText}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="processed" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5" />
                  Processed Data
                </CardTitle>
                <CardDescription>See how your API data is transformed for the dashboard</CardDescription>
              </CardHeader>
              <CardContent>
                {fetchResult?.data ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-3 bg-blue-50 rounded">
                        <h4 className="font-medium text-blue-800">Vitals</h4>
                        <div className="text-sm text-blue-600">
                          {Object.keys(fetchResult.data.vitals || {}).length} fields
                        </div>
                      </div>
                      <div className="p-3 bg-green-50 rounded">
                        <h4 className="font-medium text-green-800">Movement</h4>
                        <div className="text-sm text-green-600">
                          {Object.keys(fetchResult.data.movement || {}).length} fields
                        </div>
                      </div>
                      <div className="p-3 bg-purple-50 rounded">
                        <h4 className="font-medium text-purple-800">Audio/Visual</h4>
                        <div className="text-sm text-purple-600">
                          {Object.keys(fetchResult.data.audioVisual || {}).length} fields
                        </div>
                      </div>
                      <div className="p-3 bg-orange-50 rounded">
                        <h4 className="font-medium text-orange-800">Device</h4>
                        <div className="text-sm text-orange-600">
                          {Object.keys(fetchResult.data.device || {}).length} fields
                        </div>
                      </div>
                    </div>

                    <pre className="text-xs bg-gray-100 p-4 rounded overflow-auto max-h-96">
                      {JSON.stringify(fetchResult.data, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Database className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No processed data available</p>
                    <p className="text-sm">Run the data processing test first</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="guide" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Common Issues & Solutions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium">API Returns Success but No Data</h4>
                    <p className="text-sm text-gray-600">
                      Check the raw data tab to see your API's exact response format. The field names might be different
                      than expected.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Data Fields Not Mapping</h4>
                    <p className="text-sm text-gray-600">
                      The transformation function looks for multiple field name variations. If your fields have
                      different names, they'll be added automatically.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Intermittent Failures</h4>
                    <p className="text-sm text-gray-600">
                      This could be due to API rate limiting or cold starts. The system will automatically fall back to
                      mock data.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Next Steps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium">1. Check Raw Data Format</h4>
                    <p className="text-sm text-gray-600">Use the "Raw Data" tab to see exactly what your API returns</p>
                  </div>
                  <div>
                    <h4 className="font-medium">2. Verify Field Mapping</h4>
                    <p className="text-sm text-gray-600">Compare your API fields with the processed data structure</p>
                  </div>
                  <div>
                    <h4 className="font-medium">3. Test Dashboard</h4>
                    <p className="text-sm text-gray-600">
                      Go back to the main dashboard to see if data is now flowing correctly
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => window.open("/", "_blank")}>
                Open Dashboard
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  window.open("https://1ylh6scw41.execute-api.us-east-1.amazonaws.com/default/dummyfunction", "_blank")
                }
              >
                Test API in Browser
              </Button>
              <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
                Refresh Debug Page
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
