import {Injectable} from '@angular/core';

@Injectable()
export class SwiggyFoodServices{
 getFoodItems() {
        return ["Manchurian", "Shawarma" ];
    }
}