type EventProperties = Record<string, string | number | object | boolean>;

class AnalyticsTracker {
  private sessionId?: string;
  private userId?: string;

  constructor() {
    if (typeof window !== "undefined") {
      this.sessionId = this.getOrCreateSessionId();
    }
  }

  private getOrCreateSessionId(): string {
    let sessionId = sessionStorage.getItem("mapshot_session");

    if (!sessionId) {
      sessionId = crypto.randomUUID();
      sessionStorage.setItem("mapshot_session", sessionId);
    }
    return sessionId;
  }
  identify(userId: string) {
    this.userId = userId;
  }

  async track(eventName: string, properties: EventProperties = {}) {
    try {
      await fetch("/api/analytics/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_name: eventName,
          user_id: this.userId,
          session_id: this.sessionId,
          properties,
          page_url:
            typeof window !== "undefined" ? window.location.href : undefined,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.error("Analytics failed:", error);
    }
  }
}

export const analytics = new AnalyticsTracker();
export const track = analytics.track.bind(analytics);
export const identify = analytics.identify.bind(analytics);
