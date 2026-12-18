import path from "path";

export default (cwd, file) => {
    if(!path.isAbsolute(file)) {
        file = path.join(cwd, file);
    }
    
    return path.normalize(file);
};
