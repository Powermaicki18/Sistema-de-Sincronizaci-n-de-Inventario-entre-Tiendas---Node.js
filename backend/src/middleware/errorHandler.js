const errorHandler = (err, req, res, next) => { //interpretar cualquier error que llegue de express

    console.error(err);

    if (err.message === "Insufficient stock") {

        return res.status(400).json({
            success: false,
            message: err.message
        });

    }

    if (err.message === "Inventory does not exist") {

        return res.status(404).json({
            success: false,
            message: err.message
        });

    }

    if (err.message === "Quantity must be greater than zero") {

        return res.status(400).json({
            success: false,
            message: err.message
        });

    }

    return res.status(500).json({

        success: false,

        message: "Internal server error"

    });

};

export default errorHandler;