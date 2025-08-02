const products = require("../model/productModel");

exports.addProductController = async (req, res) => {

    const { productName, description, price, dprice, imageurl, category, stock } = req.body

    console.log(productName, description, price, dprice, imageurl, category, stock);

    const email = req.payload
    console.log(email);

    try {
        const existingProduct = await products.findOne({ productName, userMail: email })
        if (existingProduct) {
            res.status(401).json('you have already added the product')
        }
        else {
            const newProduct = new products({
                productName, description, price, dprice, imageurl, category, stock, userMail: email

            })
            await newProduct.save()
            res.status(200).json(newProduct)
        }

    } catch (error) {
        res.status(500).json(error)

    }
}

exports.getProductController = async (req, res) => {
    const email = req.payload; 

    try {
        const userProducts = await products.find({ userMail: email });
        res.status(200).json(userProducts);
    } catch (error) {
        res.status(500).json("Failed to fetch products");
    }
};

exports.deleteProductController = async (req, res) => {
    const email = req.payload;
    const { productId } = req.params; 

    try {
       
        const deletedProduct = await products.findOneAndDelete({
            _id: productId,
            userMail: email
        });

        if (deletedProduct) {
            res.status(200).json({ message: "Product deleted successfully" });
        } else {
            res.status(404).json({ message: "Product not found or unauthorized" });
        }
    } catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({ message: "Server error" });
    }
};

exports.updateProductController = async (req, res) => {
  const { id } = req.params;
  const email = req.payload;

  try {
    const product = await products.findOneAndUpdate(
      { _id: id, userMail: email },
      req.body,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

