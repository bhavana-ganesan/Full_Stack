const getController = (req, res) => {
    res.send("GET Route is Working");
};

const postController = (req, res) => {
    res.send("POST Route is Working");
};

const putController = (req, res) => {
    res.send("PUT Route is Working");
};

const deleteController = (req, res) => {
    res.send("DELETE Route is Working");
};

module.exports = {
    getController,
    postController,
    putController,
    deleteController
};