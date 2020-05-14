import * as _ from 'lodash';
import RouteUrl from '../Domain/Models/RouteUrl';

export function getRoute(url: string): RouteUrl {
   if(_.includes(url, "/users")) {
       return RouteUrl.Users;
   }else if (_.includes(url, "/posts")) {
       return RouteUrl.Posts;
   }else if (_.includes(url, "/categories")) {
    return RouteUrl.Categories;
}
   return RouteUrl.Root;

}

export function isRegisterRoute(url: string): boolean {
    return _.includes(url, "register");
}