import { prisma } from "./lib/prisma";

async function run() {
    // const createUser = await prisma.user.create({
    //     data:{
    //         name:"samia",
    //         email: "samia416@gail.com",
    //         role:"ADMIN"
    //     }
    // }) 
    // console.log("created user",createUser)

    //!create post

    // const createPost = await prisma.post.create({
    //     data:{
    //         title:"This is a title",
    //         content:"this is a big contant",
    //         authorId:1


    //     }
    // })
    // console.log("created post", createPost)


    //create profile

    // const createProfile= await prisma.profile.create({
    //     data:{
    //         bio:"this is bio",
    //         userId:1
    //     }
    // })
    // console.log(createProfile)


    //!read all users

    // const users =await prisma.user.findMany({
    //     include:{
    //         posts: true,
    //         profile:true
    //     }
    // });
    // console.dir(users,{depth:Infinity})

    //!update User data
//     const updateUser = await prisma.profile.update({
//         where:{
//             userId:1
//         },
//         data:{
//             bio:"full Stack web developer"
//         }
      
//     })

//   console.log(updateUser)

//! delete user
// const deleteUser= await prisma.user.delete({
//     where:{
//         id:2
//     }
// })
// console.log(deleteUser)


//!upsert

const upsertUser=await prisma.user.upsert({
    where:{
        email:"samia416@gail.com"
    },
    update:{
        name:"Samia Islam"
    },
    create:{
       name:"Samia Islam" ,
       email:"samia416@gail.com"
    }
})
console.log(upsertUser)
}
run()
