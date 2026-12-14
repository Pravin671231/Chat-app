# Software Requirements Specification (SRS)
## Real-Time Chat Application – MERN Stack
**Final SRS | MERN Stack | Single Page Application**

## 1. Introduction

### 1.1 Project Title
Real-Time Chat Application

### 1.2 Purpose
The purpose of this project is to develop a simple, real-time chat application using the MERN stack. Users can communicate with other users across different devices using a shared chat room.
Users can enter a username without registration or authentication, send and receive messages instantly, and view currently online users.

### 1.3 Project Scope
The application will provide the following functionality:
- Username entry without registration.
- Real-time messaging between multiple devices.
- Display usernames with messages.
- Online and offline user status.
- Join and leave notifications.
- Message history during the server session.
- Responsive single-page user interface.

### 1.4 Project Objectives
- Develop a simple and user-friendly chat application.
- Enable communication between multiple devices.
- Provide real-time message delivery.
- Display currently connected users.
- Avoid unnecessary database and authentication functionality.

## 2. Technology Stack

| Technology | Purpose |
| :--- | :--- |
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | Backend server |
| Socket.IO | Real-time communication |
| Tailwind CSS | UI styling |
| React Icons | Application icons |
| LocalStorage | Store username and local preferences |
| JavaScript | Application programming |

* **Database:** Not required.
* **Authentication:** Not required.

## 3. Functional Requirements

### 3.1 Username Management
- Users must enter a username before accessing the chat room.
- Username must not be empty.
- Users do not need to create an account.
- The entered username should be saved in LocalStorage.
- Duplicate usernames among currently connected users should be prevented.

### 3.2 Real-Time Messaging
- Users can send text messages.
- Users can receive messages from other connected users instantly.
- Messages should display the sender's username.
- Messages should display the sent time.
- Messages should appear in chronological order.
- Users can send messages using the Enter key or send button.

### 3.3 Online Users
- Display a list of currently connected users.
- Show a green indicator for online users.
- Automatically update the online user list when users join or disconnect.
- Display the total number of online users.

### 3.4 User Join and Leave Notifications
- Display a notification when a new user joins the chat.
- Display a notification when a user disconnects.
- Update the online user list automatically.

### 3.5 Message Storage
- Store messages temporarily in backend memory.
- Send recent message history to newly connected users.
- Store the username in browser LocalStorage.
- Optionally maintain a local message copy in LocalStorage.
- Messages stored in backend memory will be cleared when the server restarts.

### 3.6 Responsive Design
- The application must support desktop screens.
- The application must support tablet screens.
- The application must support mobile screens.
- The chat interface should adjust automatically to different screen sizes.

## 4. Non-Functional Requirements

### 4.1 Performance
- Messages should be delivered with minimal delay.
- The application should support multiple simultaneous connections.
- The interface should load quickly.

### 4.2 Usability
- The application should have a simple and clean interface.
- Users should easily understand the messaging functionality.
- The application should be easy to navigate.

### 4.3 Reliability
- Handle unexpected user disconnections.
- Maintain an accurate online user list.
- Handle empty messages and invalid usernames.

### 4.4 Security
- Validate usernames and message content on the backend.
- Prevent duplicate usernames among connected users.
- Render messages as text rather than unsafe HTML.
- Do not expose sensitive server information.

## 5. User Interface Requirements
The application will contain a single-page chat interface.

### 5.1 Username Entry Screen
```text
Welcome to Chat App
Enter your username to join the conversation.
Username
[Enter your username...]
[Join Chat]
```

### 5.2 Main Chat Screen
```text
Chat Room
3 Online

Online Users
John
David
Alex

John joined the chat
John
Hello everyone!
10:30 AM

You
Hi John!
10:31 AM

[Type a message...]
```

### 5.3 UI Components
The frontend should contain:
1. Username Entry
2. Chat Header
3. Online Users List
4. Message Container
5. Message Bubble
6. Message Input
7. Send Button
8. Join/Leave Notification

## 6. Backend Requirements

### 6.1 Backend Structure
The backend must contain only one source file named `server.mjs`.

```text
backend/
│
├── server.mjs
└── package.json
```

### 6.2 Backend Responsibilities
The `server.mjs` file should handle:
- Express server initialization.
- Socket.IO server configuration.
- CORS configuration.
- User connection management.
- Username registration and validation.
- Duplicate username checking.
- Real-time message broadcasting.
- Online user tracking.
- User join and leave notifications.
- Temporary message history management.
- Disconnection handling.
- Basic server health-check API.

### 6.3 API Requirements

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/health` | Check backend server status |

All messaging and online-user updates should use Socket.IO events instead of REST API requests.

## 7. Frontend Requirements

### 7.1 Frontend Folder Structure
```text
frontend/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── UsernameEntry.jsx
│   │   ├── ChatHeader.jsx
│   │   ├── OnlineUsers.jsx
│   │   ├── MessageList.jsx
│   │   ├── MessageBubble.jsx
│   │   └── MessageInput.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── vite.config.js
```

### 7.2 Frontend Responsibilities
- Display username entry screen.
- Connect to the backend using Socket.IO.
- Display online users.
- Display received messages.
- Send messages to the backend.
- Update the chat interface in real time.
- Store username in LocalStorage.
- Provide responsive UI using Tailwind CSS.

## 8. Socket.IO Event Requirements

| Event Name | Description |
| :--- | :--- |
| `user:join` | Register and join chat |
| `users:online` | Broadcast online users |
| `message:send` | Send a message |
| `message:receive` | Receive a message |
| `user:leave` | Handle user departure |
| `chat:history` | Send recent messages |

## 9. Data Structure Requirements

### 9.1 User Data
```javascript
{
  socketId: "socket-123",
  username: "John",
  status: "online"
}
```

### 9.2 Message Data
```javascript
{
  id: "message-123",
  username: "John",
  message: "Hello everyone!",
  timestamp: "2026-12-14T10:30:00.000Z"
}
```
These objects will be maintained in backend memory. They do not require MongoDB.

## 10. Application Architecture
```text
Device 1 – React Frontend (Username: John)
        │
        ▼ (Socket.IO connection)
Node.js + Express + Socket.IO
Backend: server.mjs (Connected Users + Temporary Messages)
        ▲ (Socket.IO connection)
        │
Device 2 – React Frontend (Username: David)
```
The backend acts as the central communication server. All connected devices communicate through the Socket.IO server.

## 11. Testing Requirements
The following test cases should be verified before project completion.

| Test Case | Expected Result |
| :--- | :--- |
| Enter valid username | User joins chat |
| Enter empty username | Validation message displayed |
| Enter duplicate username | Joining is rejected |
| Send a message | Message delivered to connected users |
| Open chat on another device | Both devices can communicate |
| New user joins | Online list gets updated |
| User disconnects | User removed from online list |
| Refresh browser | Username can be restored |
| Backend restarts | Temporary message history is cleared |
| Open on mobile | Responsive interface displayed |

## 12. Project Constraints and Limitations
- MongoDB is not used.
- No authentication or registration system.
- No password management.
- Only one public group chat room.
- No private messaging.
- No image or file sharing.
- No permanent server-side message storage.
- Message history is available only while the backend server is running.
- Users can choose another person's username because identity is not verified.
- All devices must connect to the same publicly accessible backend server.
- The application requires an internet or network connection to communicate across devices.

## 13. Deployment Requirements
- Frontend should be deployed on a hosting platform.
- Backend should be deployed on a server supporting Node.js and WebSocket connections.
- Configure the backend CORS settings to allow the frontend origin.
- Configure the frontend with the deployed backend URL.
- Ensure Socket.IO connections work over the internet.
- Use HTTPS and secure WebSocket connections in production.

## 14. Expected Final Outcome
The final application should be a simple, responsive, real-time chat application that allows multiple users to communicate across different devices.
Users can enter usernames, join a shared chat room, send and receive messages instantly, view online users, and receive notifications when other users join or leave.

## 15. Conclusion
This project focuses on developing a basic real-time communication application using React.js, Node.js, Express.js, and Socket.IO.
The application will use LocalStorage for username preferences and backend memory for temporary message storage. MongoDB and authentication are excluded to keep the application simple and easy to develop.

**Final technology and architecture:**
- **Frontend:** React.js + Tailwind CSS + React Icons.
- **Backend:** Node.js + Express.js.
- **Real-time communication:** Socket.IO.
- **Storage:** LocalStorage + Backend Memory.
- **Backend source files:** Only `server.mjs`.
- **Application type:** Single-page real-time group chat.

*SRS Document Completed*