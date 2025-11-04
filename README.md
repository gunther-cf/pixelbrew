# PixelBrew

An interactive, retro-themed web experience to discover global coffee varieties, find your perfect flavor profile, and learn home-brewing recipes.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/gunther-cf/pixelbrew)

PixelBrew is a visually striking web application designed to take users on a nostalgic journey through the world of coffee, wrapped in a retro 90s-era interface. The core of the application is an interactive, low-poly 3D globe where users can explore coffee-growing regions. A 'Flavor Finder' quiz guides users to their ideal taste profile, and detailed pages provide tasting notes, origin stories, and brewing guides. The entire UI is a masterpiece of retro design, featuring pixelated fonts, neon colors, and CRT scanline effects.

## Key Features

-   **Interactive 3D Globe:** Explore coffee-growing regions on a low-poly 3D globe.
-   **Flavor Finder Quiz:** A multi-step quiz to discover your personal coffee taste profile.
-   **Personalized Recommendations:** Get a curated list of coffee varieties that match your preferences.
-   **Detailed Coffee Profiles:** Learn about each coffee's origin, flavor notes, roast level, and more.
-   **Step-by-Step Brew Guides:** Master brewing methods like Pour Over, French Press, and AeroPress.
-   **Retro 90s Aesthetic:** A unique, immersive UI with pixel art, neon palettes, and CRT effects.

## Technology Stack

-   **Frontend:** React, Vite, TypeScript
-   **UI:** Tailwind CSS, shadcn/ui, Framer Motion
-   **3D Graphics:** React Three Fiber, Drei, Three.js
-   **State Management:** Zustand
-   **Backend:** Hono on Cloudflare Workers
-   **Storage:** Cloudflare Durable Objects

## Getting Started

Follow these instructions to get a local copy of the project up and running for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later)
-   [Bun](https://bun.sh/) package manager

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd pixelbrew
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

### Running the Development Server

To start the local development server, which includes both the Vite frontend and the Hono backend worker:

```bash
bun dev
```

The application will be available at `http://localhost:3000`.

## Project Structure

-   `src/`: Contains the React frontend application code, including pages, components, and hooks.
-   `worker/`: Contains the Hono backend code for the Cloudflare Worker, including API routes and Durable Object entities.
-   `shared/`: Contains TypeScript types and mock data shared between the frontend and the worker.

## Development

-   **Frontend:** All React components and pages are located in `src/`. Modify these files to update the user interface.
-   **Backend API:** API endpoints are defined in `worker/user-routes.ts` using the Hono framework.
-   **Shared Types:** To ensure type safety between the client and server, define shared data structures in `shared/types.ts`.

## Deployment

This project is configured for seamless deployment to Cloudflare Workers.

1.  **Login to Wrangler:**
    If you haven't already, authenticate with your Cloudflare account.
    ```bash
    bunx wrangler login
    ```

2.  **Deploy the application:**
    Run the deploy script, which will build the application and deploy it to your Cloudflare account.
    ```bash
    bun deploy
    ```

Alternatively, you can deploy your own version of this project with a single click.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/gunther-cf/pixelbrew)

## Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.