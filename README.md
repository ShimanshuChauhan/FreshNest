<p align="center">
    <h1 align="center">
      FreshNest
        </a>
    </h1>
    <h2 align="center"> ✨Freshness delivered, Farmers empowered✨</h2>
</p>

<img src="./images/header.png"  />
<img src="./images/freshnest_banner_3.png">

<br/>
FreshNest is an online marketplace that connects local vegetable sellers and farmers directly with customers who are seeking <strong>fresh and nutritious produce</strong>. We believe in fostering a direct connection between producers and consumers, empowering local communities, and promoting sustainable farming practices.

With FreshNest, you can explore a wide range of locally grown vegetables, sourced directly from farmers in your area. By eliminating intermediaries, we ensure that you receive the freshest and highest-quality produce while supporting local farmers and their livelihoods.

## Why Choose FreshNest? 🤷‍♂️

- **Support Local Farmers**: By purchasing from FreshNest, you contribute to the growth and prosperity of local farmers. Your support helps them sustain their agricultural practices and ensures a vibrant and resilient local food ecosystem.
- **Wide Variety**: Discover a diverse selection of vegetables from different farms, enabling you to explore new flavors, try unique heirloom varieties, and add excitement to your culinary creations.
- **Shop Local with Confidence**: Effortlessly discover farms and vendors in your area. FreshNest uses your location to connect you with nearby producers, ensuring you get the freshest produce with minimal travel time.
- **See What You're Getting**: Browse captivating images uploaded directly by sellers. Get a clear picture of the farm, and the produce itself, and gain confidence in your purchase before adding it to your cart. FreshNest fosters transparency by allowing you to virtually visit the source of your food.

## How we built it? 🤷

To deliver a user-friendly web interface, the project uses a Node.js & Express.js backend for server-side operations, while the frontend utilizes React & TailwindCSS.

The app has two user types: customers and farmers. Customers can buy products, track orders, and leave feedback. Farmers can list products, manage inventory, and communicate with customers.

#### For Customers:

- View products
- Add items to their cart
- Leave reviews on products
- Search products
- View Farm Details
- & more...

#### For Farmers:

- Add/Manage listings
- Upload images of their farm
- View/Update Profile
- View Reviews and Reply
- & more...

### Architectural Patterns and Code Organization 📂🗃️

While building FreshNest, we looked through multiple architectural patterns and decided to go with a mutation of MVP, tailoring it to our specific needs. In the repository you'll find frontend code of React divided into application and presentation folders. This aligns with the separation of concerns principle promoted by MVP. Here's what each folder contains:

#### Application Folder:

- Code for fetching data from the backend API.
- Logic for processing and formatting the raw data for use in the presentation layer.
- Any application-specific business logic related to the feature.

#### Presentation Folder:

- Reusable UI components for the overall structure of the feature's interface.
- Components responsible for displaying the formatted data received from the application layer.
- Styling information specific to how the feature is presented visually.

By separating these concerns, the code becomes more maintainable, reusable, and easier to test. It also promotes a clean separation between the data and business logic (application folder) and the visual representation of that data (presentation folder).

### Other Decisions 🐳

#### Enforcing Consistent Code with ESLint 🧹

- We leverage ESLint, a popular code linting tool, to ensure consistent coding style and identify potential errors in the JavaScript codebase (both frontend and backend).
- ESLint helps maintain clean code, reducing bugs and improving readability for everyone working on the project.

## Tech Stack 🛠️

| Technology | Tech Stack                                                                                                           | Version      |
| ---------- | -------------------------------------------------------------------------------------------------------------------- | ------------ |
| Web        | ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)        | 18.2.0       |
| Backend    | ![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)              | 20.11.1      |
| Database   | ![MongoDBAtlas](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white) | mongodbatlas |

## Support 🙏

Currently, the best way to support our project is by leaving a ⭐️. Don't forget to leave a star.

<img src="./images/footer.png"  />
