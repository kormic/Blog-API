export var storageOptions = {
    destination: './uploads/',
    filename: function (req, file, callback) {
        console.log(file)
        callback(null, file.originalname)
    }
};