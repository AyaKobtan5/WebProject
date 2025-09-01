
## Controllers

### addtocart.controller.js
Handles operations related to adding products to the shopping cart.

- **Create:** Add a product to the user's cart.
- **Read:** Retrieve cart details for a user.
- **Update:** Update the quantity of a product in the cart.
- **Delete:** Remove a product from the cart.

### category.controller.js
Manages product categories.

- **Create:** Add a new category.
  - **Endpoint:** `POST /categories`
  - **Description:** Adds a new category to the database.
- **Read:** Retrieve a list of categories or details of a specific category.
  - **Endpoint:** `GET /categories`
  - **Description:** Fetches a list of all categories.
  - **Endpoint:** `GET /categories/:id`
  - **Description:** Fetches details of a specific category by ID.
- **Update:** Update category details.
  - **Endpoint:** `PUT /categories/:id`
  - **Description:** Updates the information of an existing category.
- **Delete:** Remove a category.
  - **Endpoint:** `DELETE /categories/:id`
  - **Description:** Deletes a specific category by ID.

### manufacturers.controller.js
Handles operations related to product manufacturers.

- **Create:** Add a new manufacturer.
  - **Endpoint:** `POST /manufacturers`
  - **Description:** Adds a new manufacturer to the database.
- **Read:** Retrieve a list of manufacturers or details of a specific manufacturer.
  - **Endpoint:** `GET /manufacturers`
  - **Description:** Fetches a list of all manufacturers.
  - **Endpoint:** `GET /manufacturers/:id`
  - **Description:** Fetches details of a specific manufacturer by ID.
- **Update:** Update manufacturer details.
  - **Endpoint:** `PUT /manufacturers/:id`
  - **Description:** Updates the information of an existing manufacturer.
- **Delete:** Remove a manufacturer.
  - **Endpoint:** `DELETE /manufacturers/:id`
  - **Description:** Deletes a specific manufacturer by ID.

### orderItems.controller.js
Manages items within an order.

- **Create:** Add items to an order.
  - **Endpoint:** `POST /orderItems`
  - **Description:** Adds items to a specific order.
- **Read:** Retrieve items of a specific order.
  - **Endpoint:** `GET /orderItems/:orderId`
  - **Description:** Fetches all items within a specific order.
- **Update:** Update details of an order item.
  - **Endpoint:** `PUT /orderItems/:id`
  - **Description:** Updates the information of a specific order item.
- **Delete:** Remove an item from an order.
  - **Endpoint:** `DELETE /orderItems/:id`
  - **Description:** Deletes a specific order item by ID.

### orders.controller.js
Handles overall order management.

- **Create:** Create a new order.
  - **Endpoint:** `POST /orders`
  - **Description:** Creates a new order in the database.
- **Read:** Retrieve order details for a user.
  - **Endpoint:** `GET /orders`
  - **Description:** Fetches a list of all orders.
  - **Endpoint:** `GET /orders/:id`
  - **Description:** Fetches details of a specific order by ID.
- **Update:** Update order details (e.g., status).
  - **Endpoint:** `PUT /orders/:id`
  - **Description:** Updates the information of a specific order.
- **Delete:** Cancel an order.
  - **Endpoint:** `DELETE /orders/:id`
  - **Description:** Deletes a specific order by ID.

### product.controller.js
Manages product-related operations.

- **Create:** Add a new product.
  - **Endpoint:** `POST /products`
  - **Description:** Adds a new product to the database.
- **Read:** Retrieve a list of products or details of a specific product.
  - **Endpoint:** `GET /products`
  - **Description:** Fetches a list of all products.
  - **Endpoint:** `GET /products/:id`
  - **Description:** Fetches details of a specific product by ID.
- **Update:** Update product details.
  - **Endpoint:** `PUT /products/:id`
  - **Description:** Updates the information of a specific product.
- **Delete:** Remove a product from the catalog.
  - **Endpoint:** `DELETE /products/:id`
  - **Description:** Deletes a specific product by ID.

### user.controller.js
Handles user-related operations.

- **Create:** Register a new user.
  - **Endpoint:** `POST /users`
  - **Description:** Registers a new user in the database.
- **Read:** Retrieve user details.
  - **Endpoint:** `GET /users`
  - **Description:** Fetches a list of all users.
  - **Endpoint:** `GET /users/:id`
  - **Description:** Fetches details of a specific user by ID.
- **Update:** Update user information.
  - **Endpoint:** `PUT /users/:id`
  - **Description:** Updates the information of a specific user.
- **Delete:** Remove a user account.
  - **Endpoint:** `DELETE /users/:id`
  - **Description:** Deletes a specific user by ID.

## Routes

### addtocart.routes.js
Defines routes for add-to-cart operations, mapping HTTP requests to controller methods.

### category.routes.js
Defines routes for category operations, mapping HTTP requests to controller methods.

### homepageHandler.routes.js
Handles routing for the homepage and main entry points of the application.

### manufacturers.routes.js
Defines routes for manufacturer operations, mapping HTTP requests to controller methods.

### orderItems.routes.js
Defines routes for order item operations, mapping HTTP requests to controller methods.

### orders.routes.js
Defines routes for order operations, mapping HTTP requests to controller methods.

### product.routes.js
Defines routes for product operations, mapping HTTP requests to controller methods.

### user.routes.js
Defines routes for user operations, mapping HTTP requests to controller methods.

## Services

### addtocart.service.js
Contains business logic for add-to-cart operations.

### category.service.js
Contains business logic for category operations.

### manufacturers.service.js
Contains business logic for manufacturer operations.

### orderItems.service.js
Contains business logic for order item operations.

### orders.service.js
Contains business logic for order operations.

### product.service.js
Contains business logic for product operations.

### user.service.js
Contains business logic for user operations.