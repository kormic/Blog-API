export var storageOptions = {
    destination: 'uploads/',
    filename: function (req, file, callback) {
        callback(null, 'profile.'+file.originalname.split('.')[1]);
    }
};