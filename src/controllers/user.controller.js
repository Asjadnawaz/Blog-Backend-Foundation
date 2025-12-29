
const createUser = async (req, res) => {
    console.log("Body Data", req.body);
    console.log("Images", req.files)

    res.end();
} 

export {
    createUser
}