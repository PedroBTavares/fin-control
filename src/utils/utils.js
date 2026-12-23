export function validateType(variable, type, variableName){
    const validTypes = ["undefined", "object", "boolean", "number", "bigint", "string", "symbol", "function"];
    const correspondingType = validTypes.reduce((i, validType) => {
        if(type === validType){
            return i+1;
        }
        return i;
    }, 0);
    
    if(correspondingType !== 1){
        throw new TypeError("The type needs to be one of the following strings: " + validTypes.join(", ") + ".");
    }

    if(typeof variable !== type){
        throw new TypeError(`The "${variableName}" needs to be a type "${type}".`)
    }
}

export function validateClass(instance, validatorClass, className){
    if(!(instance instanceof validatorClass)){
        throw new TypeError("The instance needs to be class " + className + ".");
    }
}