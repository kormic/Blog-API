import RouteUrl from '../models/domain/RouteUrl';
import * as _ from 'lodash';

export function getRoute(url: string): RouteUrl {
   if(_.includes(url, "/users")) {
       return RouteUrl.Users;
   }else if (_.includes(url, "/posts")) {
       return RouteUrl.Posts;
   }
   return RouteUrl.Root;

}