import express from "express";
import {
  createOptionByproperty,
  deleteSelectOption,
  getAllOptionByproperty,
  getSelectOptionById,
  UpdateSelectOption,
} from "../controllers/SelectListController.js";

const SelectListrouter = express.Router();

/**
 * @swagger
 * tags:
 *   - name: SelectList
 *     description: Endpoints for managing select options based on properties
 */

/**
 * @swagger
 * /selectList:
 *   get:
 *     tags:
 *       - SelectList
 *     summary: Get all select options by property
 *     description: Retrieve a list of all select options.
 *     responses:
 *       200:
 *         description: List of select options retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   property:
 *                     type: string
 *                   options:
 *                     type: array
 *                     items:
 *                       type: string
 *       404:
 *         description: No select options found
 */
SelectListrouter.get("/", getAllOptionByproperty);

/**
 * @swagger
 * /selectList/detail/{id}:
 *   get:
 *     tags:
 *       - SelectList
 *     summary: Get select option details by ID
 *     description: Retrieve the details of a select option by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the select option to retrieve
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Select option details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                 property:
 *                   type: string
 *                 options:
 *                   type: array
 *                   items:
 *                     type: string
 *       404:
 *         description: Select option not found
 */
SelectListrouter.get("/detail/:id", getSelectOptionById);

/**
 * @swagger
 * /selectList/create:
 *   post:
 *     tags:
 *       - SelectList
 *     summary: Create a new select option
 *     description: Create a new select option based on property.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the select option
 *               property:
 *                 type: string
 *                 description: The property the select option relates to
 *               options:
 *                 type: array
 *                 description: Array of options to create
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Select option created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                 property:
 *                   type: string
 *                 options:
 *                   type: array
 *                   items:
 *                     type: string
 *       400:
 *         description: Invalid data provided
 */
SelectListrouter.post("/create", createOptionByproperty);

/**
 * @swagger
 * /selectList/update/{id}:
 *   put:
 *     tags:
 *       - SelectList
 *     summary: Update a select option by ID
 *     description: Update an existing select option by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the select option to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: The updated name of the select option
 *               property:
 *                 type: string
 *                 description: The updated property value
 *               options:
 *                 type: array
 *                 description: Updated array of options
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Select option updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                 property:
 *                   type: string
 *                 options:
 *                   type: array
 *                   items:
 *                     type: string
 *       400:
 *         description: Invalid data provided
 *       404:
 *         description: Select option not found
 */
SelectListrouter.put("/update/:id", UpdateSelectOption);

/**
 * @swagger
 * /selectList/delete/{id}:
 *   delete:
 *     tags:
 *       - SelectList
 *     summary: Delete a select option by ID
 *     description: Delete a select option based on its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the select option to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Select option deleted successfully
 *       404:
 *         description: Select option not found
 */
SelectListrouter.delete("/delete/:id", deleteSelectOption);

export default SelectListrouter;