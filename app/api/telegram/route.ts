import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, message, location } = await request.json()

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    if (!botToken || !chatId) {
      console.error("[v0] Missing Telegram credentials")
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 })
    }

    let telegramMessage = `
<b>📩 New Contact Form Submission</b>

<b>👤 Name:</b> <code>${escapeHtml(name)}</code>
<b>📧 Email:</b> <code>${escapeHtml(email)}</code>

<b>💬 Message:</b>
<pre>${escapeHtml(message)}</pre>
`.trim()

    if (location) {
      telegramMessage += `\n\n<b>📍 Location:</b>\n<code>${escapeHtml(location)}</code>`
    }

    telegramMessage += `\n\n<i>Sent at: ${new Date().toLocaleString()}</i>`

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramMessage,
        parse_mode: "HTML",
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("[v0] Telegram API error:", errorData)

      if (errorData.error_code === 403 && errorData.description?.includes("bots can't send messages to bots")) {
        return NextResponse.json(
          {
            error:
              "Configuration Error: TELEGRAM_CHAT_ID is set to a bot ID. Bots cannot send messages to other bots. Solution: Get your personal Telegram user ID by messaging @userinfobot, then update TELEGRAM_CHAT_ID to that ID (e.g., 123456789, not a bot token or bot username).",
          },
          { status: 400 },
        )
      }

      if (errorData.error_code === 401) {
        return NextResponse.json(
          {
            error:
              "Authentication Error: Invalid bot token. Please verify TELEGRAM_BOT_TOKEN is correct in environment variables.",
          },
          { status: 400 },
        )
      }

      if (errorData.error_code === 400) {
        return NextResponse.json(
          {
            error: "Invalid Request: The chat ID or message format is invalid. Please verify TELEGRAM_CHAT_ID.",
          },
          { status: 400 },
        )
      }

      throw new Error(`Telegram API error: ${response.status}`)
    }

    console.log("[v0] Message sent successfully to Telegram")
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Telegram error:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}

// Helper function to escape HTML special characters
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  }
  return text.replace(/[&<>"']/g, (char) => map[char])
}
