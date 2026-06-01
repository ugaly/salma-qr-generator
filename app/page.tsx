"use client"

import { useState } from "react"
import QRCode from "qrcode"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, QrCode, Link } from "lucide-react"

export default function QRCodeGenerator() {
  const [url, setUrl] = useState("")
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const generateQRCode = async () => {
    if (!url.trim()) return

    setIsGenerating(true)
    try {
      const dataUrl = await QRCode.toDataURL(url, {
        width: 300,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#ffffff",
        },
      })
      setQrDataUrl(dataUrl)
    } catch (error) {
      console.error("Error generating QR code:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadQRCode = () => {
    if (!qrDataUrl) return

    const link = document.createElement("a")
    link.download = "qrcode.png"
    link.href = qrDataUrl
    link.click()
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      generateQRCode()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl bg-slate-800/50 border-slate-700 shadow-2xl backdrop-blur-sm">
        <CardHeader className="text-center border-b border-slate-700 pb-6">
          <div className="flex items-center justify-center gap-3 mb-2">
            <QrCode className="w-8 h-8 text-emerald-400" />
            <CardTitle className="text-3xl font-bold text-white">
              QR Code Generator
            </CardTitle>
          </div>
          <p className="text-slate-400">Salma enter a URL to generate a QR code</p>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Side - Input */}
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Link className="w-4 h-4" />
                  Enter URL
                </label>
                <Input
                  type="url"
                  placeholder="https://example.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              <Button
                onClick={generateQRCode}
                disabled={!url.trim() || isGenerating}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 transition-all duration-200 disabled:opacity-50"
              >
                {isGenerating ? "Generating..." : "Generate QR Code"}
              </Button>

              {url && (
                <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600">
                  <p className="text-xs text-slate-400 mb-1">Current URL:</p>
                  <p className="text-sm text-emerald-400 break-all font-mono">
                    {url}
                  </p>
                </div>
              )}
            </div>

            {/* Right Side - QR Code Display */}
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-[280px] h-[280px] bg-slate-700/30 rounded-xl border-2 border-dashed border-slate-600 flex items-center justify-center overflow-hidden">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="Generated QR Code"
                    className="w-full h-full object-contain p-2"
                  />
                ) : (
                  <div className="text-center text-slate-500">
                    <QrCode className="w-16 h-16 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">QR Code will appear here</p>
                  </div>
                )}
              </div>

              {qrDataUrl && (
                <Button
                  onClick={downloadQRCode}
                  className="w-full max-w-[280px] bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 flex items-center justify-center gap-2 transition-all duration-200"
                >
                  <Download className="w-5 h-5" />
                  Download PNG
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
