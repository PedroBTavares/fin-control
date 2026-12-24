import Movement from "../models/movement.js";
import { validateClass, validateType } from "../utils/utils.js";

export default class FinancialControl {
    #numberMovements = 0;
    #movements = [];

    constructor(movements){
        this.initialize();
        
        this.addMovements(movements);
    }


    get numberMovements(){
        return this.#numberMovements;
    }

    get movements(){
        return this.#movements;
    }

    get revenues(){
        return this.movements.filter(movement => movement.type === "REVENUE");
    }

    get totalValueRevenues(){
        return this.revenues.reduce((i, movement) => i + movement.value, 0);
    }

    get expenses(){
        return this.movements.filter(movement => movement.type === "EXPENSE");
    }

    get totalValueExpense(){
        return this.expenses.reduce((i, movement) => i + movement.value, 0);
    }

    get balance(){
        return this.totalValueRevenues - this.totalValueExpense;
    }


    initialize(){
        //quando finalizar o módulo storage.js adicionar código nesta função.
    }

    addMovement(movement){
        validateClass(movement, Movement);

        this.movements.push(movement);

        //função correspondente do módulo storage.js
        
        this.#numberMovements++;
    }

    addMovements(movements){
        for(const movement of movements){
            this.addMovement(movement);
        }
    }

    removeMovement(id){
        for(const [index, movement] of this.movements.entries()){
            if(movement.id === id){
                this.movements.splice(index, 1);

                //função correspondente do módulo storage.js
                
                return;
            }
        }

        throw new Error("Nothing movement finded with id " + id + ".");
    }

    searchMovement(id){
        const movementFinded = this.movements.find(movement => movement.id === id);

        if(movementFinded === undefined){
            throw new Error("Nothing movement finded with id " + id + ".");
        }

        return movementFinded;
    }

    filterMovementsByValue({initValue, endValue}){
        const init = initValue !== undefined;
        const end = endValue !== undefined;

        if(!init && !end){
            throw new Error("It is need to provide at least one of the parameters (initValue or endValue).")
        }
        if(init){
            validateType(initValue, "number", "init");
        }
        if(end){
            validateType(endValue, "number", "end");
        }
        if(init && end){
            if(endValue < initValue){
                throw new RangeError("The endValue needs to be greater than initValue.");
            }
        }
        if(end && !init){
            if(endValue <= 0){
                throw new RangeError("The endValue needs to be greater than or equal to 0.");
            }
        }

        return this.movements.filter(movement => {
            if(init && !end){
                return movement.value >= initValue;
            }
            if(end && !init){
                return movement.value <= endValue;
            }
            if(init && end){
                return movement.value >= initValue && movement.value <= endValue
            }
        });
    }

    filterMovementsByCategory(category){
        validateType(category, "string", "category");

        return this.movements.filter(movement => movement.category === category);
    }

    filterMovementsByDateTime({initDateTime, endDateTime}){
        const init = initDateTime !== undefined;
        const end = endDateTime !== undefined;

        if(!init && !end){
            throw new Error("It is need to provide at least one of the parameters (initDateTime or endDateTime).")
        }
        if(init){
            validateClass(initDateTime, Date);
        }
        if(end){
            validateClass(endDateTime,Date);
        }
        if(init && end){
            if(endDateTime < initDateTime){
                throw new RangeError("The endDateTime needs to be after than initDateTime.");
            }
        }

        return this.movements.filter(movement => {
            if(init && !end){
                return movement.dateTime >= initDateTime;
            }
            if(end && !init){
                return movement.dateTime <= endDateTime;
            }
            if(init && end){
                return movement.dateTime >= initDateTime && movement.dateTime <= endDateTime
            }
        });
    }

    toJSON(){
        return this.movements.map(movement => movement.toJSON());
    }

    static toJSON(movements){
        return movements.map(movement => movement.toJSON());
    }

    toString(){
        return this.movements.join("\n\n");
    }

    static toString(movements){
        return movements.join("\n\n");
    }
}