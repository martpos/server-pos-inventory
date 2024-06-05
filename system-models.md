> [!NOTE]
> This file serves as a guide and planning for the system. The implementation of the concepts described here is pending and will soon be implemented in the code.

# Inventory, Folder, and Product Management System

## Description

This system manages inventories, folders, and associated products. Below are the data models and their relationships, with the inventory as the main entity.

## Data Models

### Inventory

- **Attributes:**
  - `mid` (int): Unique identifier of the inventory.
  - `ref` (int): Reference identifier.
  - `name` (string): Name of the inventory.
  - `description` (string): Description of the inventory.
  - `pin` (int or null): PIN for performing important actions within the inventory such as deleting folders, products, or the inventory itself and its content.
  - `totalFolders` (int): Total number of folders.
  - `totalProducts` (int): Total number of products.
  - `createdAt` (datetime): Date and time of inventory creation.
  - `updatedAt` (datetime): Date and time of the last update.
  - `createdBy` (string): User who created the inventory.

### Folder

- **Attributes:**
  - `mid` (int): Unique identifier of the folder.
  - `ref` (int): Reference identifier.
  - `name` (string): Name of the folder.
  - `description` (string): Description of the folder.
  - `totalProducts` (int): Total number of products in the folder.
  - `createdAt` (datetime): Date and time of folder creation.
  - `updatedAt` (datetime): Date and time of the last update.
  - `createdBy` (string): User who created the folder.
  - `inventoryRef` (int): Reference to the inventory to which the folder belongs.

### BasicProduct

- **Attributes:**
  - `mid` (int): Unique identifier of the product.
  - `ref` (int): Reference identifier.
  - `name` (string): Name of the product.
  - `price` (decimal): Price of the product.
  - `picture` (object): Product image with fields:
    - `url` (string): Image URL.
    - `public_id` (string): Public ID of the image.
  - `folderRef` (int): Reference to the folder to which the product belongs.
  - `inventoryRef` (int): Reference to the inventory to which the product belongs.
  - `createdAt` (datetime): Date and time of product creation.
  - `updatedAt` (datetime): Date and time of the last update.
  - `createdBy` (string): User who created the product.

## Relationships Between Models

1. **Inventory to Folder**: An inventory can have multiple folders.
2. **Folder to BasicProduct**: A folder can contain multiple basic products.
3. **Inventory to BasicProduct**: An inventory can have multiple basic products directly associated.

## JavaScript Object Examples

### Example of `Inventory` Object

```javascript
const inventory = {
  mid: 1,
  ref: 1001,
  name: 'Main Inventory',
  description: 'Electronic products inventory',
  pin: 1234,
  totalFolders: 5,
  totalProducts: 200,
  createdAt: '2024-06-04T10:00:00Z',
  updatedAt: '2024-06-04T12:00:00Z',
  createdBy: 'admin',
};
```

### Example of `Folder` Object

```javascript
const folder = {
  mid: 1,
  ref: 2001,
  name: 'Folder A',
  description: 'Smartphones folder',
  totalProducts: 50,
  createdAt: '2024-06-04T10:00:00Z',
  updatedAt: '2024-06-04T12:00:00Z',
  createdBy: 'admin',
  inventoryRef: 1001,
};
```

### Example of `BasicProduct` Object

```javascript
const basicProduct = {
  mid: 1,
  ref: 3001,
  name: 'Smartphone X',
  price: 299.99,
  picture: {
    url: 'https://example.com/smartphone_x.jpg',
    public_id: 'smartphone_x_001',
  },
  folderRef: 2001,
  inventoryRef: 1001,
  createdAt: '2024-06-04T10:00:00Z',
  updatedAt: '2024-06-04T12:00:00Z',
  createdBy: 'admin',
};
```

## Additional Considerations

### Data Validation

1. **Validation of `BasicProduct`**:

   - Verify that `price` is greater than or equal to zero to avoid negative prices.
   - Ensure that `name` is not empty.
   - Example validation in JavaScript:

   ```javascript
   function validateBasicProduct(basicProduct) {
     if (basicProduct.price < 0) {
       throw new Error('Price cannot be negative.');
     }
     if (!basicProduct.name) {
       throw new Error('Product name cannot be empty.');
     }
   }
   ```

2. **Updating Totals**:

   - When a `Folder` or a `BasicProduct` is created or updated, the totals of `totalFolders` and `totalProducts` in the associated `Inventory` must be updated.
   - Example update logic:

   ```javascript
   function updateInventoryTotals(inventory, folder, basicProduct) {
     inventory.totalFolders = getFolderCount(inventory);
     inventory.totalProducts = getProductCount(inventory);
     folder.totalProducts = getProductCountInFolder(folder);
   }

   function getFolderCount(inventory) {
     // Logic to count the number of folders in the inventory
   }

   function getProductCount(inventory) {
     // Logic to count the number of products in the inventory
   }

   function getProductCountInFolder(folder) {
     // Logic to count the number of products in the folder
   }
   ```

### Security and Access Control

1. **Authentication and Authorization**: A middleware is used to validate the JWT in each request to ensure that only authenticated users can access the data. This middleware decrypts the JWT and verifies the existence of the user. If the user does not exist, access is not allowed.

   ```javascript
   const jwt = require('jsonwebtoken');

   function authMiddleware(req, res, next) {
     const token = req.header('Authorization').replace('Bearer ', '');
     try {
       const decoded = jwt.verify(token, 'secretKey'); // Replace 'secretKey' with the appropriate secret key
       req.user = decoded;
       next();
     } catch (e) {
       res.status(401).send({ error: 'Unauthorized.' });
     }
   }
   ```

2. **Role-Based Access Control**: Implement different levels of access based on the user's role (e.g., admin, manager, cashier) to ensure that only users with appropriate permissions can perform certain actions.

### Auditing and Traceability

1. **Auditability**: The `createdAt`, `updatedAt`, and `createdBy` fields allow tracking who created and modified the records, and when these changes were made. This is crucial for data traceability and auditing.

2. **Transaction History**: Maintaining time records (`createdAt` and `updatedAt`) allows generating historical reports and tracking detailed operations.
