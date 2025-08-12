import { ProductModel } from "../models/ProductModel.js";
import expressAsyncHandler from "express-async-handler";
import { PinComment } from "../utils/until.js";
import cloudinary from "cloudinary";
import { data } from "../data.js";
import mongoose from "mongoose";

export const getAllProduct = expressAsyncHandler(async (req, res) => {
    // TODO: Handler add products to database
    // await ProductModel.deleteMany()
    // const product = await ProductModel.insertMany(data.products)
    // ProductModel.find()
    //     .then(product => res.send(product))
    //     .catch(err => console.log(err))

    const products = await ProductModel.find({});
    res.send(products);
});

export const paginationProduct = expressAsyncHandler(async (req, res, next) => {
    const perPage = 4;
    const page = parseInt(req.params.page) || 1;

    try {
        const products = await ProductModel
            .find({})
            .skip(perPage * page - perPage)
            .limit(perPage);

        const count = await ProductModel.countDocuments();

        res.send({
            products: products,
            current: page,
            pages: Math.ceil(count / perPage),
        });
    } catch (err) {
        next(err);
    }
});

export const findProductById = expressAsyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        // TODO: Can handler return id format 
        // return res.status(400).send({ message: "Invalid product ID format" });
        res.status(404).send({ message: "Product not found" });
    }

    const product = await ProductModel.findById(id);

    if (product) {
        res.status(200).send(product);
    } else {
        res.status(404).send({ message: "Product not found" });
    }
});

export const getAllProductTypes = expressAsyncHandler(async (req, res) => {
    try {
        const types = await ProductModel.distinct("type");

        if (types.length > 0) {
            res.status(200).json(types);
        } else {
            res.status(404).json({ message: "No product types found" });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

export const filterProductByType = expressAsyncHandler(async (req, res) => {
    const filterProductByType = await ProductModel
        .find({ type: req.params.type })
        .limit(10);
    res.send(filterProductByType);
});

export const SearchProduct = expressAsyncHandler(async (req, res) => {
    const name = req.query.name;

    try {
        const products = await ProductModel.find({
            name: { $regex: name, $options: "i" },
        });

        if (products.length > 0) {
            return res.status(200).send(products);
        } else {
            res.status(404).send({ message: "Product not found" });
        }
    } catch (error) {
        return res.status(500).send({ message: "Server error", error: error.message });
    }
});


export const filterProductByRandomField = expressAsyncHandler(async (req, res) => {
    const filters = {};

    if (req.body.name) filters.name = { $regex: req.body.name, $options: 'i' };
    if (req.body.price) filters.price = req.body.price;
    if (req.body.salePrice) filters.salePrice = req.body.salePrice;
    if (req.body.type) filters.type = req.body.type;
    if (req.body.image) filters.image = req.body.image;
    if (req.body.amount) filters.amount = req.body.amount;
    if (req.body.rating) filters.rating = req.body.rating;
    if (req.body.numReviews) filters.numReviews = req.body.numReviews;


    try {
        const products = await ProductModel.find(filters);

        if (products.length > 0) {
            return res.status(200).json(products);
        } else {
            return res.status(404).json({ message: "No product types found" });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
});

export const RateProduct = expressAsyncHandler(async (req, res) => {
    const product = await ProductModel.findById(req.params.id);

    if (product) {
        const existsUser = product.reviews.find((x) => x.name === req.body.name);
        if (existsUser) {
            res.send({ message: "You have exist review!" });
        } else {
            product.reviews.push(req.body);
            const updateProduct = await product.save();
            res.send(updateProduct);
        }
    } else {
        res.status(400).send({ message: "Product not found" });
    }
});

export const CommentProduct = expressAsyncHandler(async (req, res) => {
    const product = await ProductModel.findById(req.params.id);
    if (product) {
        product.comments.push(req.body);
        const updateCommentProduct = await product.save();
        res.send(updateCommentProduct);
    } else {
        res.status(400).send({ message: "Product not found" });
    }
});


export const AddProduct = expressAsyncHandler(async (req, res) => {

    console.log("Result: " + req)

    try {
        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: "dev_setups",
        });
    console.log("Result: " + result)

        const product = new ProductModel({
            name: req.body.name,
            price: req.body.price,
            salePrice: req.body.salePrice,
            type: req.body.type || "iphone",
            amount: req.body.amount,
            image: result.secure_url,
            cloudinary_id: result.public_id,
            rating: 0,
            os: req.body.os,
            ram: req.body.ram,
            battery: req.body.battery,
            rom: req.body.rom,
            camera: req.body.camera,
            special: req.body.special,
            design: req.body.design,
            screen: req.body.screen,
        });

        const newProduct = await product.save();
    console.log("product: " + product)


        if (newProduct) {
            return res
                .status(201)
                .send({ message: "New Product Created", data: newProduct });
        } else {
            res.send("error add product");
        }
    } catch (error) {
        console.error('Error while creating product:', error);

        if (error.name === 'ValidationError') {
            return res.status(400).send({ message: error.message });
        }

        if (!res.headersSent) {
            return res.status(500).send({ message: "Server error" });
        }
    }
});

export const UpdateProduct = expressAsyncHandler(async (req, res) => {
    try {
        const product = await ProductModel.findById(req.body._id);
        if (!product) {
            return res.status(404).send({ message: "Product not found" });
        }

        if (req.file) {
            await cloudinary.uploader.destroy(product.cloudinary_id);
        }

        let result;

        if (req.file) {
            result = await cloudinary.uploader.upload(req.file.path);
        }

        product.name = req.body.name || product.name;
        product.amount = req.body.amount || product.amount;
        product.price = req.body.price || product.price;
        product.salePrice = req.body.salePrice || product.salePrice;
        product.type = req.body.type || product.type;
        product.image = result?.secure_url || product.image;
        product.cloudinary_id = result?.public_id || product.cloudinary_id;
        product.rating = req.body.rating || product.rating;
        product.os = req.body.os || product.os;
        product.ram = req.body.ram || product.ram;
        product.battery = req.body.battery || product.battery;
        product.rom = req.body.rom || product.rom;
        product.camera = req.body.camera || product.camera;
        product.special = req.body.special || product.special;
        product.design = req.body.design || product.design;
        product.screen = req.body.screen || product.screen;

        const updatedProduct = await product.save();

        if (updatedProduct) {
            return res.status(200).send({ message: "Update successful", data: updatedProduct });
        } else {
            return res.status(500).send({ message: "Update failed" });
        }
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).send({ message: "Invalid product ID" });
        }
        return res.status(500).send({ message: "Server error", error: error.message });
    }
});

export const DeleteProduct = expressAsyncHandler(async (req, res) => {
    const deleteProduct = await ProductModel.findById(req.params.id);
    // cloudinary.uploader.destroy(deleteProduct.cloudinary_id);

    if (deleteProduct) {
        await deleteProduct.deleteOne();
        res.send({ message: "product deleted" });
    } else {
        res.send("error in deletion");
    }
});


export const RepCommentProduct = expressAsyncHandler(async (req, res) => {
    const product = await ProductModel.findById(req.params.id);
    if (product) {
        const indexComment = product.comments.findIndex(
            (item) => item._id == req.body.idComment
        );
        product.comments[indexComment].replies.push(req.body);

        await product.save();
        res.send(product);
    } else {
        res.status(400).send({ message: "product not found" });
    }
});

export const PinCommentProduct = expressAsyncHandler(async (req, res) => {
    const product = await ProductModel.findById(req.params.id);
    if (product) {
        const indexComment = product.comments.findIndex(
            (item) => item._id == req.body.idComment
        );
        product.comments[indexComment] = req.body;
        PinComment(product.comments, indexComment, 0);

        await product.save();
        res.send(product);
    } else {
        res.status(400).send({ message: "product not found" });
    }
});

export const BlogProduct = expressAsyncHandler(async (req, res) => {
    const product = await ProductModel.findById({ _id: req.params.id });

    if (product) {
        product.blog = req.body.blogContent;
        await product.save();
        res.send(product);
    } else {
        res.send({ message: "product not found" });
    }
});
