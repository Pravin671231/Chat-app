# Project Milestone & Issues – Real-Time Chat Application

* **Project:** Real-Time Chat Application (MERN Stack)
* **Technology:** React.js, Node.js, Express.js, Socket.IO, Tailwind CSS, React Icons, LocalStorage.
* **Architecture:** True Single-Page Application with Username Entry Modal

---

# 🏆 Milestone 1: Real-Time Chat Application – Complete Single-Page MVP

**Status:** Open  
**Total Issues:** 5  
**Goal:** Build, integrate, test, and deploy a responsive, single-page real-time group chat application using React, Express, and Socket.IO with a centered modal for username entry and zero database/authentication overhead.

---

## Issue #1: Project Setup and Backend Configuration
**Priority & Labels:** `priority:high`, `backend`, `setup`  
**Dependencies:** None

### Description
Set up the frontend and backend project structure. Configure the Express server and Socket.IO to support real-time communication between multiple devices.

### Tasks / Checklist
- [ ] Create frontend using React.js and Vite.
- [ ] Install and configure Tailwind CSS.
- [ ] Install React Icons.
- [ ] Create backend folder.
- [ ] Create only one backend source file named `server.mjs`.
- [ ] Configure Express.js server.
- [ ] Install and configure Socket.IO.
- [ ] Configure CORS.
- [ ] Create server health-check API (`GET /api/health`).
- [ ] Configure frontend-backend connection.

### Acceptance Criteria
- [ ] Frontend and backend must run successfully.
- [ ] Express server must start without errors.
- [ ] Socket.IO connection must work.
- [ ] Frontend must connect to the backend.
- [ ] Backend must contain only `server.mjs` as its source file.

---

## Issue #2: Username Entry Modal and User Management
**Priority & Labels:** `priority:high`, `frontend`, `backend`  
**Dependencies:** Issue #1

### Description
Implement username entry functionality via a centered modal overlay on the main single-page interface. Users must enter a valid username in the modal before unlocking and interacting with the chat room. Authentication and separate registration pages are not required.

### Tasks / Checklist
- [ ] Create centered Username Entry Modal component (`UsernameModal.jsx`) with a semi-transparent backdrop overlay (`bg-slate-900/50 backdrop-blur-sm`).
- [ ] Auto-focus the username input field when the modal opens.
- [ ] Add Join Chat button and support `Enter` key submission.
- [ ] Prevent modal dismissal via backdrop clicks until a valid username is entered.
- [ ] Validate empty usernames with inline error feedback.
- [ ] Prevent duplicate usernames among connected users.
- [ ] Store username in LocalStorage.
- [ ] Register users through Socket.IO and smoothly close the modal upon success.
- [ ] Handle user connection and disconnection.
- [ ] Restore saved username when appropriate or allow reopening the modal to change username.

### Acceptance Criteria
- [ ] Username entry modal renders automatically over the main chat page on initial load.
- [ ] Users must enter a valid username to dismiss the modal and join.
- [ ] Empty and duplicate active usernames must be rejected with clear modal feedback.
- [ ] Username should be saved in LocalStorage.
- [ ] Users should be able to join from different devices.

---

## Issue #3: Real-Time Messaging Functionality
**Priority & Labels:** `priority:high`, `frontend`, `backend`, `socket.io`  
**Dependencies:** Issue #1, Issue #2

### Description
Implement real-time messaging functionality using Socket.IO. Connected users should be able to send and receive messages instantly through a shared chat room.

### Tasks / Checklist
- [ ] Create message input component (disabled while the username modal is open).
- [ ] Create send message button.
- [ ] Implement Enter key message sending.
- [ ] Implement Socket.IO message sending event (`message:send`).
- [ ] Implement message receiving event (`message:receive`).
- [ ] Display sender username.
- [ ] Display message timestamp.
- [ ] Display messages in chronological order.
- [ ] Store temporary messages in backend memory.
- [ ] Send recent message history (`chat:history`) to newly connected users.
- [ ] Validate empty messages.
- [ ] Display messages using differentiated chat bubbles (own vs. others).

### Acceptance Criteria
- [ ] Users can send messages successfully.
- [ ] Messages must appear instantly on other connected devices.
- [ ] Every message must display the sender's username.
- [ ] Messages must display timestamps.
- [ ] Empty messages must not be sent.
- [ ] Recent messages must be available to newly connected users during the server session.

---

## Issue #4: Online Users and Join/Leave Notifications
**Priority & Labels:** `priority:medium`, `frontend`, `backend`, `socket.io`  
**Dependencies:** Issue #1, Issue #2

### Description
Implement online user tracking and notifications. Users should be able to see who is currently connected to the chat room.

### Tasks / Checklist
- [ ] Create Online Users component with profile initials/avatars.
- [ ] Display connected usernames.
- [ ] Add green (`#16A34A`) online status indicator.
- [ ] Display total online user count.
- [ ] Implement online users broadcast event (`users:online`).
- [ ] Display user joined notification.
- [ ] Display user left notification (`user:leave`).
- [ ] Remove disconnected users from the online list.
- [ ] Update online users automatically.
- [ ] Handle unexpected disconnections.

### Acceptance Criteria
- [ ] Online users must be displayed correctly.
- [ ] Online user count must update automatically.
- [ ] Newly connected users must appear in the list.
- [ ] Disconnected users must be removed.
- [ ] Join and leave notifications must be displayed.
- [ ] All connected devices must receive updated online user information.

---

## Issue #5: Single-Page Responsive UI, Integration and Testing
**Priority & Labels:** `priority:high`, `frontend`, `testing`, `deployment`  
**Dependencies:** Issue #1, Issue #2, Issue #3, Issue #4

### Description
Complete the true single-page chat application UI with the overlay modal, integrate all frontend and backend functionality, and test communication between multiple devices.

### Tasks / Checklist
- [ ] Design the complete single-page chat interface (Base chat layer + Overlay modal layer) with no route changes.
- [ ] Integrate `UsernameModal.jsx` overlay over the main chat view.
- [ ] Integrate chat header (with app name, online count, and optional menu to clear local chat or reopen username modal).
- [ ] Integrate online users sidebar (collapsible panel on mobile).
- [ ] Integrate message list and message input.
- [ ] Apply Tailwind CSS styling matching the defined color palette (`#2563EB`, `#F8FAFC`, `#F1F5F9`, etc.).
- [ ] Add React Icons.
- [ ] Make both the single-page layout and username modal responsive across desktop, tablet, and mobile.
- [ ] Test messaging between multiple devices.
- [ ] Test username modal validation and backdrop lock behavior.
- [ ] Test online and offline status.
- [ ] Test unexpected disconnections.
- [ ] Test message history.
- [ ] Fix identified bugs.
- [ ] Deploy frontend and backend.

### Acceptance Criteria
- [ ] Entire application renders on one single page without route changes.
- [ ] Username modal opens over the chat layout and unlocks the UI upon valid entry.
- [ ] The UI and modal are responsive on desktop, tablet, and mobile.
- [ ] Multiple devices communicate through the deployed backend in real time.
- [ ] Online users update correctly.
- [ ] No MongoDB or authentication functionality is included.
- [ ] The application runs without critical errors.

---

## Milestone Progress Summary

| Issue | Title | Priority | Dependencies |
| :--- | :--- | :--- | :--- |
| **#1** | Project Setup and Backend Configuration | High | None |
| **#2** | Username Entry Modal and User Management | High | Issue #1 |
| **#3** | Real-Time Messaging Functionality | High | Issue #1, #2 |
| **#4** | Online Users and Join/Leave Notifications | Medium | Issue #1, #2 |
| **#5** | Single-Page Responsive UI, Integration and Testing | High | Issue #1, #2, #3, #4 |

---

## Execution Order Within Milestone 1

1. **Issue #1 – Project Setup** *(Start first)*: Configure frontend, backend, and Socket.IO.
2. **Issue #2 – Username Modal & User Management**: Implement modal-based username entry, validation, and Socket.IO connections.
3. **Issue #3 – Real-Time Messaging**: Implement sending and receiving messages.
4. **Issue #4 – Online Users**: Implement online status and join/leave notifications.
5. **Issue #5 – Single-Page Integration & Testing** *(Final)*: Complete single-page UI + modal overlay, test across devices, and deploy.