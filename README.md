# Abhishek | Personal Portfolio

A modern, responsive personal portfolio website showcasing my professional experience, technical skills, Salesforce expertise, projects, and software development journey.

Built with Next.js, React, TypeScript, and Tailwind CSS, the portfolio provides a professional platform for recruiters, hiring managers, and potential collaborators to explore my work and connect with me.

---

## About Me

Hi, I'm **Abhishek**, a Software Developer with an interest in Salesforce development, software engineering, automation, and building practical technology solutions.

I enjoy working across different technologies, solving real-world problems, and continuously expanding my technical knowledge.

**Areas of Interest:**
- Salesforce Administration and Development
- Software Development
- Web Application Development
- Process Automation
- API Integration
- Problem Solving

---

## Portfolio Features

### 1. Professional Introduction
A dedicated landing section introducing my professional profile, development interests, and career focus.

### 2. About Me
An overview of my background, technical interests, and professional journey.

### 3. Technical Skills
A presentation of my technical knowledge, development tools, programming technologies, and Salesforce expertise.

### 4. Salesforce Expertise
Highlights of my Salesforce knowledge, including administration, configuration, development, and platform-related experience.

### 5. Professional Experience
Details of my professional experience, responsibilities, and contributions.

### 6. Projects
A showcase of selected projects demonstrating my practical development experience and technical capabilities.

### 7. Education
Academic background and educational qualifications.

### 8. Contact Form
A contact form that allows visitors, recruiters, and potential collaborators to send enquiries directly through the website.

Email notifications are integrated using the Resend email service.

### 9. Resume Download
Visitors can access and download my professional resume directly from the portfolio.

### 10. Responsive Design
Designed to provide a consistent browsing experience across desktop, tablet, and mobile devices.

### 11. Interactive UI
Includes navigation, visual effects, scroll-based reveal animations, and theme-related UI components.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 14 |
| Frontend | React |
| Language | TypeScript |
| Styling | Tailwind CSS, Custom CSS |
| UI | Responsive Components |
| Email Service | Resend API |
| Deployment | Vercel |
| Version Control | Git and GitHub |

---

## Project Structure

```text
Abhishek_Portfolio/
│
├── public/
│   └── resume.pdf
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/
│   │   │   │   └── route.ts
│   │   │   │
│   │   │   └── download-resume/
│   │   │       └── route.ts
│   │   │
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── FlowCanvas.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Nav.tsx
│   │   ├── Projects.tsx
│   │   ├── Salesforce.tsx
│   │   ├── Skills.tsx
│   │   └── ThemeProvider.tsx
│   │
│   ├── hooks/
│   │   └── useReveal.ts
│   │
│   └── styles/
│       └── globals.css
│
├── .env.example
├── .gitignore
├── next.config.js
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── README.md
```

---

## Getting Started

Follow these instructions to run the portfolio locally.

### Prerequisites

Make sure you have installed:

- Node.js 18.17 or later
- npm
- Git
- A code editor such as Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Abhishek_Portfolio.git
```

### 2. Navigate to the Project

```bash
cd Abhishek_Portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory.

Add the following configuration:

```env
RESEND_API_KEY=your_resend_api_key
```

Replace the placeholder with your actual Resend API key.

**Important:** Never commit `.env.local` or expose your API keys in public repositories.

### 5. Start the Development Server

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:3000
```

---

## Contact Form – Email Integration

The portfolio uses [Resend](https://resend.com/) to handle contact form email notifications.

### How It Works

1. A visitor fills in the contact form.
2. The form submits the information to the Next.js contact API.
3. The API processes the request.
4. Resend handles the email delivery.
5. The portfolio owner receives the enquiry by email.

### Environment Configuration

The API key is stored securely in the environment variable:

```env
RESEND_API_KEY=your_resend_api_key
```

For production deployment, configure the same variable in the Vercel project environment settings.

A verified sending domain may be required for production email delivery, depending on the sender configuration.

---

## Resume Download

The portfolio includes a dedicated resume download API:

```text
/api/download-resume
```

The resume PDF is maintained inside the `public/` directory.

Visitors can use the portfolio's resume download functionality to access the latest available resume.

---

## Production Build

To generate an optimized production build, run:

```bash
npm run build
```

To run the production application locally after building:

```bash
npm run start
```

---

## Deployment

The portfolio is designed for deployment on [Vercel](https://vercel.com/).

### Deployment Steps

1. Push the project source code to GitHub.
2. Sign in to Vercel.
3. Import the GitHub repository.
4. Configure the required environment variables.
5. Deploy the project.
6. Verify the production website and contact form.

Vercel automatically detects the Next.js framework and configures the appropriate build settings.

**Required Environment Variable:**

```env
RESEND_API_KEY=your_resend_api_key
```

Make sure the variable is configured for the Production environment.

---

## Version Control

This project uses Git for version control and GitHub for source code management.

Sensitive environment files, build outputs, and installed dependencies are excluded through `.gitignore`.

---

## Connect With Me

I'm always interested in connecting with professionals, exploring opportunities, collaborating on projects, and discussing technology.

- **Email:** abhishek.vmt9731@gmail.com
- **LinkedIn:** [Connect with me](https://www.linkedin.com/in/abhishek-b5a1a026a)
- **GitHub:** [ABHISHEK0138](https://github.com/ABHISHEK0138)

**Location:** Bengaluru, India

---

## License

This project is maintained as a personal portfolio.

The source code is publicly available for viewing and learning purposes. All personal branding, resume content, and original portfolio materials belong to their respective owner.

---

**Built with dedication by Abhishek.**