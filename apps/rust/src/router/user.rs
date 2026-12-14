


use crate::router::state::User;

pub fn test() -> String{
    let user = User{
        id : String::from("al"),
        email : String::from("email@gmail.com")
    };

    println!("{:?}", user.id);
    user.email
}