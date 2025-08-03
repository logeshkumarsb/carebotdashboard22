"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface DataRecord {
  id: string
  timestamp: string
  source: string
  value: number
  status: "processed" | "pending" | "error"
  type: string
}

interface DataTableProps {
  isConnected: boolean
}

export function DataTable({ isConnected }: DataTableProps) {
  const [records, setRecords] = useState<DataRecord[]>([])

  useEffect(() => {
    if (!isConnected) return

    const interval = setInterval(() => {
      const sources = ["Sensor-A", "Sensor-B", "API-Gateway", "Mobile-App", "IoT-Device"]
      const types = ["Temperature", "Humidity", "Pressure", "Motion", "Light"]
      const statuses: ("processed" | "pending" | "error")[] = [
        "processed",
        "processed",
        "processed",
        "pending",
        "error",
      ]

      const newRecord: DataRecord = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleString(),
        source: sources[Math.floor(Math.random() * sources.length)],
        value: Math.floor(Math.random() * 1000) + 100,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        type: types[Math.floor(Math.random() * types.length)],
      }

      setRecords((prev) => [newRecord, ...prev.slice(0, 19)]) // Keep last 20 records
    }, 3000)

    return () => clearInterval(interval)
  }, [isConnected])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "processed":
        return <Badge variant="default">Processed</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "error":
        return <Badge variant="destructive">Error</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Data Stream</CardTitle>
        <CardDescription>Real-time data records as they are processed and stored</CardDescription>
      </CardHeader>
      <CardContent>
        {!isConnected ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-lg font-medium">No Active Connection</div>
            <div className="text-sm">Connect to view live data stream</div>
          </div>
        ) : records.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-lg font-medium">Waiting for Data...</div>
            <div className="text-sm">Data will appear here as it arrives</div>
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-mono text-sm">{record.id}</TableCell>
                    <TableCell className="text-sm">{record.timestamp}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{record.source}</Badge>
                    </TableCell>
                    <TableCell>{record.type}</TableCell>
                    <TableCell className="font-mono">{record.value.toLocaleString()}</TableCell>
                    <TableCell>{getStatusBadge(record.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
