# Product CRUD API – Syntecxhub Internship Project

This project is developed as part of the **Syntecxhub Internship Program (Project-2)**.  
It implements a **RESTful API** with full CRUD operations for managing a **Product** resource using **Node.js, Express.js, and MongoDB (Mongoose)**.

---

## 🚀 Features

- Create a new product 
- Retrieve all products 
- Retrieve a product by ID  
- Update product details  
- Delete a product  
- Filter products by category
- Filter products by price range
- Pagination support for product listing 
- Input validation for required fields  
- Proper HTTP status codes for responses  
- Tested thoroughly using Postman  

---
   
## 🛠 Tech Stack

- **Node.js** – JavaScript runtime  
- **Express.js** – Backend framework  
- **MongoDB** – NoSQL database  
- **Mongoose** – MongoDB object modeling  
- **Postman** – API testing  

---
## 📁 Project Structure
``` bash

Syntecxhub_Product_CRUD_API/
├── config/
│ └── db.js  
├── controllers/
│ └── productController.js  
├── models/
│ └── Product.js  
├── routers/
│ └── ProductRouter.js  
├── server.js  
├── package.json
├── .env.example  
└── screenshots/  

```

---

## ⚙️ Installation & Setup

1. **Clone the repository:**
```bash
git clone https://github.com/shaista020/Syntecxhub_Product_CRUD_API.git
cd Syntecxhub_Product_CRUD_API
Install dependencies:

npm install


Create a .env file based on .env.example:

PORT=5000
MONGO_URI=your_mongodb_connection_string


Run the server:

npm run dev


API is now running at:

http://localhost:5000/api/products

 
### 📸 Screenshots

**Create product (POST)**  
![Create product](screenshots/create_product.png)
![alt text](image.png)
**Get products (GET)**  
![Get products](screenshots/get_products.png)
![alt text](image-1.png)
**Update product (PUT)**  
![Update product](screenshots/update_product.png)
![alt text](image-2.png)
 
Filter by Category
![alt text](image-3.png)
Get All Products (Pagination) 
![alt text](image-4.png)
Filter by Price Range
![alt text](image-5.png)
delete
![alt text](image-6.png)