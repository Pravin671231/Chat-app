# UI Requirements Document (UI Document)

## Real-Time Chat Application – MERN Stack

**UI Specification | True Single Page Application | Modal Username Entry | Responsive Design**

## 1. UI Overview

The application will feature a clean, modern chat interface contained entirely on **one single page**. Upon loading, the main chat interface renders in the background while a centered **Username Entry Modal** appears on top. Once a user enters a valid username, the modal closes smoothly, allowing them to interact immediately with the shared chat room and view online users without any page navigation.

### UI Technologies

* React.js

* Tailwind CSS

* React Icons

* Socket.IO

## 2. Design Requirements

| Property | Requirement | 
| ----- | ----- | 
| **Design Style** | Modern and Minimal | 
| **Layout** | True Single Page (Chat UI + Overlay Modal) | 
| **Primary Color** | Blue (`#2563EB`) | 
| **Background** | Light Gray (`#F8FAFC`) | 
| **Modal Backdrop** | Semi-transparent Dark Overlay (`rgba(15, 23, 42, 0.5)` / `bg-slate-900/50`) | 
| **Message Style** | Chat Bubbles | 
| **Font** | Inter / Sans-serif | 
| **Icons** | React Icons | 
| **Responsive** | Mobile, Tablet, Desktop | 

## 3. Single-Page Layout & Components

The entire application lives on a single view composed of two layers:

1. **Base Layer:** Main Chat Interface (Header, Online Users Sidebar, Message List, Message Input).
2. **Overlay Layer:** Username Entry Modal (displayed automatically when no active username is set).

### 3.1 Username Entry Modal (Overlay)

#### Purpose
Prompt users to enter their username inside a centered modal dialog over the main chat page before participating in the conversation.

#### Wireframe / Layout Preview

```
+-------------------------------------------------------------------+
| [Dimmed / Blurred Main Chat Page in Background]                   |
|                                                                   |
|          +---------------------------------------------+          |
|          |           Welcome to Chat App               |          |
|          | Connect with people and start chatting      |          |
|          |              in real time.                  |          |
|          |                                             |          |
|          |  Enter Username                             |          |
|          |  [ Your username...                      ]  |          |
|          |                                             |          |
|          |  [               Join Chat               ]  |          |
|          |                                             |          |
|          |         No registration required            |          |
|          +---------------------------------------------+          |
|                                                                   |
+-------------------------------------------------------------------+
```

#### UI Components
* Modal backdrop overlay (prevents interacting with chat until joined).
* Modal card container with rounded corners and shadow.
* Application logo.
* Welcome heading.
* Username input field.
* Join Chat button.
* Inline validation message (for empty or duplicate usernames).

#### UI Behavior
* Appears automatically on initial load if no username is active in the session.
* Cannot be dismissed by clicking outside until a valid username is entered.
* Username cannot be empty or duplicate an active user.
* Upon clicking **Join Chat** (or pressing `Enter`), the username is saved in LocalStorage, registered via Socket.IO, and the modal closes to reveal the active single-page chat room.

### 3.2 Main Chat Interface (Base Page)

#### Purpose
Provide a shared chat room where multiple users can send and receive messages in real time on the same single page.

#### Wireframe / Layout Preview

```
+--------------------+---------------------------------------------+
| Chat Room          | Real-time messaging                3 Online |
+--------------------+---------------------------------------------+
| Online Users       |                    Today                    |
|                    |            John joined the chat             |
| [J] John           |                                             |
|     ● Online       |  John                                       |
|                    |  +-----------------------+                  |
| [D] David          |  | Hello everyone!       | 10:30 AM         |
|     ● Online       |  +-----------------------+                  |
|                    |                                             |
| [A] Alex           |                                        You  |
|     ● Online       |                  +-----------------------+  |
|                    |         10:31 AM | Hi John!              |  |
|                    |                  +-----------------------+  |
|                    |                                             |
|                    |  David                                      |
|                    |  +-----------------------+                  |
|                    |  | How are you?          | 10:32 AM         |
|                    |  +-----------------------+                  |
|                    +---------------------------------------------+
|                    | [ Type a message...                ] [Send] |
+--------------------+---------------------------------------------+
```

#### UI Components

| Component | Description | 
| ----- | ----- | 
| **Username Modal** | Centered overlay dialog for entering a username | 
| **Chat Header** | Application name, current user badge, and online count | 
| **Online Users** | Displays connected users | 
| **Message List** | Displays all chat messages | 
| **Message Bubble** | Displays individual messages | 
| **Message Input** | Text input for messages (disabled while modal is open) | 
| **Send Button** | Sends messages | 
| **Timestamp** | Displays message time | 

## 4. Component Specifications

### 4.1 Username Entry Modal
* Centered vertically and horizontally over the chat layout.
* Auto-focuses the username text input on open.
* Displays clear error feedback below the input if empty or taken.
* Smooth fade/scale transition upon opening and closing.

### 4.2 Chat Header
* Display application name.
* Display total online users.
* Display online status.
* Provide optional menu for clearing local chat view or changing username (re-opens modal).

### 4.3 Online Users
* Display usernames.
* Display profile initials or avatars.
* Show green indicator (`#16A34A`) for online status.
* Automatically update user count.
* Remove disconnected users.

### 4.4 Message Bubble
* Display sender username.
* Display message content.
* Display timestamp.
* Use different alignment for own and other users' messages.

### 4.5 Message Input
* Provide a text input field.
* Provide a send button.
* Send messages using Enter.
* Prevent empty messages.
* Clear input after successful sending.

## 5. UI Colors and Styling

| Element | Color Name / Sample | Hex Code | RGB Value | Tailwind CSS Class | 
| ----- | ----- | ----- | ----- | ----- | 
| **Primary** | Royal Blue 🔵 | `#2563EB` | `rgb(37, 99, 235)` | `bg-blue-600` / `text-blue-600` | 
| **Primary Hover** | Deep Blue 🔵 | `#1D4ED8` | `rgb(29, 78, 216)` | `hover:bg-blue-700` | 
| **Background** | Slate Light ⚪ | `#F8FAFC` | `rgb(248, 250, 252)` | `bg-slate-50` | 
| **Secondary Background** | Soft Gray ⚪ | `#F1F5F9` | `rgb(241, 245, 249)` | `bg-slate-100` | 
| **Modal Surface** | Pure White ⬜ | `#FFFFFF` | `rgb(255, 255, 255)` | `bg-white` | 
| **Modal Backdrop** | Translucent Slate ⬛ | `#0F172A` (50%) | `rgba(15, 23, 42, 0.5)` | `bg-slate-900/50 backdrop-blur-sm` | 
| **Text** | Dark Slate ⚫ | `#0F172A` | `rgb(15, 23, 42)` | `text-slate-900` | 
| **Secondary Text** | Muted Slate 🔘 | `#64748B` | `rgb(100, 116, 139)` | `text-slate-500` | 
| **Online Status** | Emerald Green 🟢 | `#16A34A` | `rgb(22, 163, 74)` | `bg-green-600` / `text-green-600` | 
| **Error** | Crimson Red 🔴 | `#DC2626` | `rgb(220, 38, 38)` | `text-red-600` / `border-red-600` | 
| **Own Message Bubble** | Royal Blue 🔵 | `#2563EB` | `rgb(37, 99, 235)` | `bg-blue-600 text-white` | 
| **Other Message Bubble** | Soft Gray ⚪ | `#F1F5F9` | `rgb(241, 245, 249)` | `bg-slate-100 text-slate-900` | 

## 6. Responsive UI Requirements

| Device | UI Behavior | 
| ----- | ----- | 
| **Desktop** | Online users sidebar and chat area side by side; centered modal (`max-w-md`) | 
| **Tablet** | Compact sidebar and chat area; centered modal (`max-w-md`) | 
| **Mobile** | Chat area takes full width; online users in collapsible panel; full-width padded modal (`w-[92%]`) | 

### Mobile Layout Preview

```
+----------------------------------+
| Chat Room               3 Online |
+----------------------------------+
|              Today               |
|                                  |
| John                             |
| +--------------------+           |
| | Hello everyone!    |           |
| +--------------------+           |
|                                  |
|                             You  |
|           +--------------------+ |
|           | Hi John!           | |
|           +--------------------+ |
|                                  |
+----------------------------------+
| [ Type a message...     ] [Send] |
+----------------------------------+
```

## 7. Single-Page UI Flow

```
[ Single Page Loads (Main Chat Rendered in Background) ]
                          │
                          ▼
         [ Username Entry Modal Opens ] ◄──(Invalid / Empty)──┐
                          │                                   │
                       (Valid) ───────────────────────────────┘
                          │
                          ▼
        [ Modal Closes -> Active Chat Room ]
           ├──► Send / Receive Messages
           ├──► View Online Users
           └──► Join / Leave Notifications
```

## 8. Frontend Component Structure

```
src/
│
├── components/
│   ├── UsernameModal.jsx
│   ├── ChatHeader.jsx
│   ├── OnlineUsers.jsx
│   ├── MessageList.jsx
│   ├── MessageBubble.jsx
│   └── MessageInput.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

## 9. UI Acceptance Criteria

* \[ \] Entire application renders on one single page without route changes.
* \[ \] Username entry modal opens automatically over the chat screen on initial load.
* \[ \] Users must enter a valid, non-duplicate username to close the modal.
* \[ \] Chat interface becomes interactive immediately after modal submission.
* \[ \] Online users must be displayed and update automatically.
* \[ \] Messages must display sender names and timestamps.
* \[ \] Own and received messages must have different styles.
* \[ \] Send button and Enter key must work.
* \[ \] Join and leave notifications must be displayed.
* \[ \] Both the single-page layout and modal must be responsive across devices.
* \[ \] Tailwind CSS and React Icons must be used.

## 10. Final UI Deliverables

| Deliverable | Status | 
| ----- | ----- | 
| Single-Page Chat Layout | Required | 
| Username Entry Modal | Required | 
| Chat Header | Required | 
| Online Users Sidebar | Required | 
| Message Bubble Design | Required | 
| Message Input | Required | 
| Mobile Responsive Layout | Required | 
| UI Integration with Socket.IO | Required | 

> **Final UI Goal:** A clean, modern, true single-page real-time chat interface with an integrated username entry modal that works seamlessly across desktop, tablet, and mobile devices.