# User Management UI

A React-based user management application with profile editing, user administration, and support features.

## Features

- **User Management**: View, add, edit, and delete users with modal interfaces.
- **Profile Management**: Editable profile with tabs for Basic Info, Education & Skills, and Experience.
- **Navbar**: Custom logo with ESTD 2025, support link, notifications dropdown, and profile access.
- **Support Page**: Dedicated support contact page.
- **Notifications**: Dropdown for user notifications.
- **Responsive Design**: Built with Tailwind CSS for mobile and desktop compatibility.
- **Data Persistence**: Uses localStorage for saving user and profile data.

## Tech Stack

- **Frontend**: React, React Router
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Persistence**: localStorage
- **Build Tool**: Create React App

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sirimuthinti/user-management-ui.git
   cd user-management-ui
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The app will run on `http://localhost:3000` (or another port if 3000 is occupied).

## Usage

- Navigate to `/` for the Users page to manage users.
- Go to `/profile` to view and edit your profile.
- Use the navbar to access support or notifications.
- Edit basic info in the profile by clicking the ✏️ icon.

## Project Structure

```
src/
├── components/
│   ├── AddUserModal.jsx
│   ├── BasicInfoForm.jsx
│   ├── EducationForm.jsx
│   ├── ExperienceForm.jsx
│   ├── Navbar.jsx
│   ├── NotificationsDropdown.jsx
│   ├── ProfileCard.jsx
│   ├── Tabs.jsx
│   ├── ViewUserModal.jsx
│   └── EditUserModal.jsx
├── pages/
│   ├── MyProfile.jsx
│   ├── Support.jsx
│   └── Users.jsx
├── App.js
├── index.js
└── ...
```

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature-name`.
3. Commit changes: `git commit -m 'Add feature'`.
4. Push to branch: `git push origin feature-name`.
5. Open a pull request.

## License

This project is licensed under the MIT License.
