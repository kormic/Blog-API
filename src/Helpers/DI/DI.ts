import { Container } from "inversify";

import TYPES from './Types';

import IUnitOfWork from "../../UnitOfWork/IUnitOfWork";
import UnitOfWork from '../../UnitOfWork/UnitOfWork';

export function CreateContainer(): Container {
    const container = new Container();

    container.bind<IUnitOfWork>(TYPES.IUnitOfWork).to(UnitOfWork);
    
    return container;
}