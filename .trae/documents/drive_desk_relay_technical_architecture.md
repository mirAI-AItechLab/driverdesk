## 1. Architecture design

```mermaid
graph TD
    A[User Browser] --> B[Next.js Frontend]
    B --> C[Agora Web SDK]
    B --> D[Backend API]
    
    subgraph "Frontend Layer"
        B
    end
    
    subgraph "External Services"
        C
        D
    end
```

## 2. Technology Description
- Frontend: Next.js@14 (App Router) + TypeScript + TailwindCSS
- Initialization Tool: create-next-app
- Backend: External API (http://localhost:3000)
- Voice Service: Agora Web SDK
- Audio Recording: Browser MediaRecorder API

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| / | Main interface page with role switcher and call controls |

## 4. API definitions

### 4.1 Voicemail Upload API
```
POST /api/voicemail/upload
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| audio | File | true | Audio recording file (multipart/form-data) |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| transcript | string | Transcribed audio content |
| requestCard | object | Structured request information |
| briefingAudioUrl | string | URL to briefing audio file |

### 4.2 Latest Request API
```
GET /api/request/latest
```

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| requestCard | object | Latest request card data |
| briefingAudioUrl | string | URL to briefing audio file |
| timestamp | string | Request creation time |

## 5. Environment Variables
- NEXT_PUBLIC_AGORA_APP_ID: Agora application ID for voice calls
- BACKEND_BASE_URL: Backend API base URL (default: http://localhost:3000)

## 6. Key Dependencies
- agora-rtc-sdk-ng: Agora Web SDK for real-time communication
- next: Next.js framework
- react: React library
- typescript: TypeScript support
- tailwindcss: Utility-first CSS framework