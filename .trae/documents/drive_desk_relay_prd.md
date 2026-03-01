## 1. Product Overview
DriveDesk Relay is a hackathon demo application that enables real-time voice communication between customers and drivers using Agora Web SDK, with an intelligent voicemail fallback system. The product solves the problem of missed connections by allowing customers to leave voice messages that are automatically processed and made available to drivers.

This demo showcases a dual-role interface where customers can initiate calls and drivers can respond or receive voicemail briefings, making it ideal for ride-sharing or delivery service scenarios.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Customer | Automatic role selection | Can initiate calls, join channels, publish microphone audio, record voicemail |
| Driver | Automatic role selection | Can join channels, subscribe to audio, accept/ignore calls, fetch request cards, play briefing audio |

### 2.2 Feature Module
Our DriveDesk Relay demo consists of the following main page:
1. **Main Interface**: role switcher, channel configuration, call controls, transcript display, request card viewer.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Main Interface | Role Switcher | Toggle between Customer and Driver roles with immediate UI updates |
| Main Interface | Channel Configuration | Display and edit channel name field with default "drivedesk-demo" |
| Main Interface | Customer Controls | Join/Call button to initiate Agora channel connection and microphone publishing |
| Main Interface | Driver Controls | Join button for channel subscription, Accept/Ignore buttons for incoming calls |
| Main Interface | Voicemail Recorder | Record button activates MediaRecorder for up to 30 seconds with stop capability |
| Main Interface | Transcript Area | Display transcribed voicemail content returned from backend processing |
| Main Interface | Request Card | Show structured request information including customer details and audio briefing |
| Main Interface | Audio Playback | Play briefing audio with stop functionality for immediate interruption |

## 3. Core Process
**Customer Flow**: Select Customer role → Configure channel name → Click Join/Call → Connect to Agora channel and publish microphone → If Driver accepts, maintain active call → If Driver ignores or 10s timeout, switch to voicemail mode → Record audio message (max 30s) → Upload recording to backend → Display confirmation

**Driver Flow**: Select Driver role → Configure channel name → Click Join → Subscribe to channel audio → When Customer calls, display Accept/Ignore options → If Accept, establish two-way communication → If Ignore or timeout, Customer enters voicemail mode → Fetch latest request card from backend → Play briefing audio with stop control

```mermaid
graph TD
    A[Role Selection] --> B{Customer or Driver}
    B -->|Customer| C[Configure Channel]
    B -->|Driver| D[Configure Channel]
    C --> E[Click Join/Call]
    D --> F[Click Join]
    E --> G{Driver Response}
    G -->|Accept| H[Active Call]
    G -->|Ignore/Timeout| I[Voicemail Mode]
    I --> J[Record Audio]
    J --> K[Upload to Backend]
    F --> L[Wait for Call]
    L --> M{Incoming Call}
    M -->|Accept| H
    M -->|Ignore| N[Customer to Voicemail]
    K --> O[Fetch Request Card]
    O --> P[Play Briefing Audio]
```

## 4. User Interface Design

### 4.1 Design Style
- Primary color: Blue (#0066CC) for active states and buttons
- Secondary color: Gray (#666666) for inactive elements
- Button style: Rounded rectangles with clear hover states
- Font: System default sans-serif, 14px base size
- Layout: Vertical stack with card-based sections
- Icons: Minimal text-based labels, no emoji

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Main Interface | Role Switcher | Horizontal toggle buttons with active state highlighting |
| Main Interface | Channel Input | Text input field with label, default value pre-filled |
| Main Interface | Control Buttons | Large action buttons with disabled states during operations |
| Main Interface | Status Display | Text area showing current connection and call status |
| Main Interface | Transcript Area | Scrollable text box for voicemail transcriptions |
| Main Interface | Request Card | Structured card layout with customer info and audio player |

### 4.3 Responsiveness
Desktop-first design with basic mobile adaptation. Touch interactions optimized for both customer and driver workflows.