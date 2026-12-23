import { validateClass, validateType } from "../utils/utils.js";

export default class Movement {
    static #numberInstances = 0;
    //Depois armazenar o valor em movements.json e pegar com storage.js.
    //Número de instâncias criadas, mas não de instâncias existentes.
    #id;
    #description;
    #value;
    #category;
    #dateTime;
    #type;

    constructor(description, value, category, type, dateTime){
        this.#id = Movement.#numberInstances;
        Movement.#numberInstances++;

        if(dateTime === undefined){
            this.#dateTime = new Date();
        } else {
            this.dateTime = dateTime;
        }

        this.description = description;
        this.value = value;
        this.category = category;
        this.type = type;
    }

    
    get id(){
        return this.#id;
    }

    get description(){
        return this.#description;
    }
    set description(description){
        validateType(description, "string", "movementInstance.description");

        this.#description = description;
    }

    get value(){
        return this.#value;
    }
    set value(value){
        validateType(value, "number", "movementInstance.value");
        if(!Number.isFinite(value)){
            throw new RangeError("The value needs to be a finite number.");
        }
        if(value <= 0){
            throw new RangeError("The value needs to be greater than 0.");
        }

        this.#value = value;
    }

    get category(){
        return this.#category;
    }
    set category(category){
        validateType(category, "string", "movementInstance.category");

        this.#category = category;
    }
    
    get dateTime(){
        return this.#dateTime;
    }
    set dateTime(dateTime){
        validateClass(dateTime, Date);

        this.#dateTime = dateTime;
    }

    get type(){
        return this.#type;
    }
    set type(type){
        validateType(type, "string", "movementInstance.type");
        if(type !== "REVENUE" && type !== "EXPENSE"){
            throw new RangeError("The movementInstance.type needs to be \"REVENUE\" or \"EXPENSE\".");
        }

        this.#type = type;
    }

    toJSON(){
        return {
            "id": this.id,
            "description": this.description,
            "value": this.value,
            "category": this.category,
            "dateTime": this.dateTime,
            "type": this.type
        };
    }

    toString(){
return `Movement:
id: ${this.id}
description: ${this.description}
value: ${this.value}
category: ${this.category}
dateTime: ${this.dateTime}
type: ${this.type}`;
    }
}