import logo from './logo.svg';
import { useState, useEffect } from 'react';
import './App.css';
import {Container,Form,Button,Row,Col,Card} from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useUser,useSupabaseClient } from '@supabase/auth-helpers-react';
import { v4 as uuidv4} from 'uuid';

//https://avetlvuwbulvlfdlnrhh.supabase.co/storage/v1/object/public/images/249bf1c9-998e-4e0a-aa81-c23d2d725ebe/ad7f2395-dddc-412f-bb77-16394429bc00

const CDNURL="https://avetlvuwbulvlfdlnrhh.supabase.co/storage/v1/object/public/images/";

//CDNURL + user.id + "/" +image.name

function App() {
  const [email,setEmail]=useState("");
  const [images,setImages]=useState([])
  const user=useUser();
  const supabase=useSupabaseClient();
  console.log(email);

  async function getImages(){
    const {data,error}=await supabase.storage.from('images').list(user?.id + "/", {
      limit:100,
      offset:0,
      sortBy:{column:"name",order:"asc"}
    }) //cooper
    //data:[image1,image2,image3]
    //image1:{name:"subscribe to coopercode.png"}
    
    //to load image1:CDNURL.com/subscribe to cooper.png ->hosted image
    if(data !=null){
        setImages(data);
    }
    else{
      alert("error loading immages");
      console.log(error);
    }
  }

  useEffect(() =>{
      if(user){
        getImages();
      }
  },[user])
  async function magicLinkLogin() {
    const {data,error}=await supabase.auth.signInWithOtp({
      email:email
    });

    if(error){
      alert("error sending email");
      console.log(error);
    }else{
      alert("check your email for a magic link");
    }
    
  }
  async function signOut(){
     const {error}=await supabase.auth.signOut();
  }

  async function uploadImage(e){
    let file= e.target.files[0];

    // user id:cooper
    //cooper/
    //cooper/myNamneOfImage.png
    //Lindsay/myNameOfImage.png
    const {data,error}=await supabase.storage.from('images').upload(user.id+"/"+uuidv4(),file) //uuid, taylorSwift.png -> taylorSwift.png
    if(data){
      getImages();
    }
    else{
      console.log(error);
    }
  }

  async function deleteImage(imageName){
    const {error}=await supabase.storage.from('images').remove([user.id + "/" + imageName])

    if(error){
      alert(error);
    }
      else{
        getImages();
      }
    }

  return (
    <Container align="center" className='container-sm mt-4'>
      {/*
      if they don't exist:show them login page
      if the user is exists: show them images}
      
      */}
      {user==null?
      <>
      <h1>Welcome to imagebox</h1>
      <Form>
        <Form.Group className='mb-3' style={{maxWidth:"500px"}}>
          <Form.Label>Enter an Email to sign in</Form.Label>
          <Form.Control
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          />

        </Form.Group>
        <Button variant="primary" onClick={() => magicLinkLogin()}>
          Get Magic Link</Button>'
      </Form>
      </>
      :
      <>
      <h1>your image</h1>
      <Button onClick={() => signOut()}>signOut</Button>
      <p>Current user:{user.email}</p>
      <p>Use the choose File button below to upload</p>
      <Form.Group className="mb-3" style={{maxWidth:"500px"}}>
        <Form.Control type="file" accept="image/png, image/jpeg" onChange={(e) => uploadImage(e)} />

      </Form.Group>
      <hr />
      <h3>Your Images</h3>
      {/*
      to get an image://CDNURL + user.id + "/" +image.name
      images:[image1,image2,image3]
       */}
       <Row xs={1} md={3} className='g-4'>
        {images.map((image) => {
          return(
            <Col key={CDNURL +user.id + "/" +image.name}>
              <Card>
                <Card.Img variant="top" src={CDNURL +user.id + "/" +image.name}/>
                <Card.Body>
                  <Button variant="danger" onClick={() => deleteImage(image.name)}>Delete images</Button>
                </Card.Body>
              </Card>
            
            
            </Col>
          )
        })}
       </Row>
      </>}

    </Container>
  );
}

export default App;
