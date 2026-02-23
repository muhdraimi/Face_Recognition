/*
There are 8 functions that I have implemented for my project. 
First function, the most important one , is the taking snapshot. This function is the most important one out of all as it takes the image of when I pressed the button "snapshot". With this function, i am able to get the image of the pic where i pressed the button. Without this function, the other functions would not work as it depends solely on getting the image.
Second function, is displaying the normal image. In my project, there is the function normalimage() where it draws displays the snapshot that was taken.
Third function is displaying the image in greyscale. There are two parts that i implemented this to. First part is the greyscalepic(). In this function, i take in the picture that was snapshotted from the live webcam video. With this image, i was able to implement the greyscale effect onto the image and displaying it into the canvas. For the second function, face detection function was called to aid this function. The second function is called facedetectgreyscale(). It takes in the width, height and the pixels of where it detects the face and apply the greyscale effect. This can be seen by pressing the right key on the keyboard after face detected.
Fourth function is, displaying the image in red, green and blue colors individually. In order to achieve this,  only enter the value of the color that is wanted whereas the other colors are left at 0.
Fifth function is, ability to control the threshold of the image for red,green and blue individually. For this function, a slider is created to allow how much of the threshold needed for each color.
Sixth function is displaying image in colourspace. For the two colorspaces, I picked HSV and YCBCR. For this function to work, a formula to calculate the conversion is required by passing in the pixels into the formula.
Seventh function is ability to control the threshold of the colourspace images. A slider is created to control the value of the color.
Eightth function is the face detection. In order for the function to work, a library have to be importaed which is the objectdetect and the objectdetect.frontalface. This has to be called together with the image that requires the facial detection, from there on, all the 3 functions, pixelated , blur and hsv for the detected face are able to work as it takes in the value from the detection , which is the x,y as well as the width and height.

Extension function: I was able to add in HSI and CMYK filters for the faces. I was also able to add this effect where it turns greyscale as well as add sunglasses to the eyes and the chain on the neck.


*/

var video;
var screenshot = false;
var imagegreyscale;

//declaring for Face detection
var faceImg;
var detector;
var classifier = objectdetect.frontalface;
var scaleFactor = 1.2;

//sliders for the threshold
var redSlider;
var greenSlider;
var blueSlider;


var sunglasses;
var chain;

var spacing = 60;

//loading pictures for the effect
function preload(){
    sunglasses = loadImage("assets/sunglasses.png");
    chain = loadImage("assets/chain.png")
}

function setup() {
    createCanvas(1000, 1000);
    pixelDensity(1);
    video = createCapture(VIDEO);
    video.hide();
    
    
    //button to take screenshot
    takepic = createButton("Snapshot");
    takepic.position(70,270);
    takepic.mousePressed(takesnapshot);
    takepic.size(200,20)
        
    //drawing slider
    drawSlider();
    
    //defining the size of the face need to detect
    detector = new objectdetect.detector(160, 135, scaleFactor, classifier);
    
    var detectforface = createImage(160, 120);    
}
////////////////////////////////////
function draw() {
    background(255,255,255);
    image(video, 10, 10, 300,240);
    
    //the format boxes
    drawFormat();
    
    //only call if button is pressed
    if (screenshot == true){
        greyscalepic();
        normalpic();
        redpic();
        greenpic();
        bluepic();
        redthreshold();
        greenthreshold();
        bluethreshold();
        rgbToHSV();
        detectface();
        rgbToYCBCR();    
        hsvthreshold();
        ycbcrthreshold();
        rgbtoHSI();
        rgbtoCMYK();
        
    }

    
        
}


    

function takesnapshot(){
    //declaring that the button is pressed
    screenshot = true;
    
    // putting in variable to use for filters
    imagegreyscale = video.get();
    normalimage = video.get();
    redimage = video.get();
    blueimage = video.get();
    greenimage = video.get();
    thresholdredimg = video.get();
    thresholdblueimg = video.get();
    thresholdgreenimg = video.get();
    rgbconversionimg = video.get();
    ycbcrimg = video.get();
    hsiimg=video.get();
    cmykimg = video.get();
    gethsvthreshold = video.get();
    getycbcrthreshold = video.get();
    imgforfacedetection = video.get();
    detectforface = video.get();
    detectforface2 = video.get();
    detectforface3 = video.get();
    detectforface4 = video.get();
    detectforface5 = video.get();
    detectforface6 = video.get();
    
    video = createCapture(VIDEO);
    video.hide();
    
    
}

//slider
function drawSlider(){
    redSlider = createSlider(0,256,125);
    redSlider.position(450,600)
   
    greenSlider = createSlider(0,255,125);
    greenSlider.position(640,600)
    
    blueSlider = createSlider(0,255,125);
    blueSlider.position(820,600)
    
    hsvSlider = createSlider(0,255,125);
    hsvSlider.position(640,980)
    
    ycbcrSlider = createSlider(0,255,125);
    ycbcrSlider.position(820,980)
}

//grid
function drawFormat(){
    push()
    fill(255)
    strokeWeight(8)
    // left column
    rect(438,100,160,120);
    rect(438,223+spacing,160,120);
    rect(438,410+spacing,160,120);
    rect(438,600+spacing,160,120);
    rect(438,790+spacing,160,120);
    
    rect(620,100,160,120);
    rect(620,223+spacing,160,120);
    rect(620,410+spacing,160,120);
    rect(620,600+spacing,160,120);
    rect(620,790+spacing,160,120);
    
    rect(800,223+spacing,160,120);
    rect(800,410+spacing,160,120);
    rect(800,600+spacing,160,120);
    rect(800,790+spacing,160,120);
    
    rect(20,470,160,120)
    rect(200,470,160,120)
    pop()
    
    textSize(28);
    text("Webcam",470,90)
    text("Grey",670,90)
    text("Red",490,215+spacing)
    text("Green",660,215+spacing)
    text("Blue",850,215+spacing)
    text("Threshold(R)",440,390+spacing)
    text("Threshold(G)",620,390+spacing)
    text("Threshold(B)",800,390+spacing)
    text("Webcam",470,585+spacing)
    text("HSV",660,585+spacing)
    text("YCBCR",830,585+spacing)
    text("Face Detect",445,775+spacing)
    text("Threshold(H)",620,775+spacing)
    text("Threshold(Y)",800,775+spacing)
    text("HSI",70,460)
    text("CMYK",240,460)
    push()
    textSize(14)
    text("Take snapshot to capture image",10,300)
    text("Press left key to activate HSV filter on detected face",10,320)
    text("Right key for grey scale effect",10,340)
    text("UP KEY for blur effect",10,360)
    text("DOWN key for pixelized effect",10,380) 
    text("Extension : Enter key for sunglasses effect.",10,400)
    pop()
    
}

//displaying the normal pictures
function normalpic(){
    
    image(normalimage, 438, 100, 160,120);
    image(normalimage, 438, 600+spacing, 160,120)
}


//for greyscale picture
function greyscalepic(){

    imagegreyscale.loadPixels();
    
    for(var y=0;y<imagegreyscale.height;y++){
        for(var x=0;x<imagegreyscale.width;x++){

            var pixelIndex = ((imagegreyscale.width * y) + x)*4;
            var pixelRed = imagegreyscale.pixels[pixelIndex + 0];
            var pixelGreen = imagegreyscale.pixels[pixelIndex + 1];
            var pixelBlue = imagegreyscale.pixels[pixelIndex + 2];
            var pixelAlpha = imagegreyscale.pixels[pixelIndex + 3];
            var ave = ((pixelRed + pixelGreen + pixelBlue)/3);
            
            ave = ave * 1.0;
            ave = constrain(ave,0,255);
            
            imagegreyscale.pixels[pixelIndex+0] = ave;
            imagegreyscale.pixels[pixelIndex+1] = ave;
            imagegreyscale.pixels[pixelIndex+2] = ave;
            
        }
    }
    imagegreyscale.updatePixels();
    image(imagegreyscale,620,100,160,120);
}

//for red picture
function redpic(){
    redimage.loadPixels();
    //load image pixel values into array pixels
    
    for(var y=0;y<redimage.height;y++){
        for(var x=0;x<redimage.width;x++){
            
            var pixelIndex = ((redimage.width * y) + x)*4;
            var pixelRed = redimage.pixels[pixelIndex + 0];
            var pixelGreen = redimage.pixels[pixelIndex + 1];
            var pixelBlue = redimage.pixels[pixelIndex + 2];
       
            pixelRed = constrain(pixelRed,0,255);
            pixelGreen = constrain(pixelGreen,0,255);
            pixelBlue = constrain(pixelBlue,0,255);
            
            redimage.pixels[pixelIndex+0] = pixelRed;
            redimage.pixels[pixelIndex+1] = 0;
            redimage.pixels[pixelIndex+2] = 0;
            redimage.pixels[pixelIndex+3] = 255;
            
            
        }
    }
    redimage.updatePixels();
    
    image(redimage,438,223+spacing,160,120);;
}


//for the green picture
function greenpic(){
    greenimage.loadPixels();
    
    for(var y=0;y<greenimage.height;y++){
        for(var x=0;x<greenimage.width;x++){
            
            var pixelIndex = ((greenimage.width * y) + x)*4;
            var pixelRed = greenimage.pixels[pixelIndex + 0];
            var pixelGreen = greenimage.pixels[pixelIndex + 1];
            var pixelBlue = greenimage.pixels[pixelIndex + 2];
       
            pixelRed = constrain(pixelRed,0,255);
            pixelGreen = constrain(pixelGreen,0,255);
            pixelBlue = constrain(pixelBlue,0,255);
            
            greenimage.pixels[pixelIndex+0] = 0;
            greenimage.pixels[pixelIndex+1] = pixelGreen;
            greenimage.pixels[pixelIndex+2] = 0;
            greenimage.pixels[pixelIndex+3] = 255;
            
            
        }
    }
    greenimage.updatePixels();
    
    image(greenimage,620,223+spacing,160,120);;
}

//for the blue picture
function bluepic(){
    blueimage.loadPixels();
    
    for(var y=0;y<blueimage.height;y++){
        for(var x=0;x<blueimage.width;x++){
            
            var pixelIndex = ((blueimage.width * y) + x)*4;
            var pixelRed = blueimage.pixels[pixelIndex + 0];
            var pixelGreen = blueimage.pixels[pixelIndex + 1];
            var pixelBlue = blueimage.pixels[pixelIndex + 2];
       
            pixelRed = constrain(pixelRed,0,255);
            pixelGreen = constrain(pixelGreen,0,255);
            pixelBlue = constrain(pixelBlue,0,255);
            
            blueimage.pixels[pixelIndex+0] = 0;
            blueimage.pixels[pixelIndex+1] = 0;
            blueimage.pixels[pixelIndex+2] = pixelBlue;
            blueimage.pixels[pixelIndex+3] = 255;
            
            
        }
    }
    blueimage.updatePixels();
    
    image(blueimage,800,223+spacing,160,120);;
}

//for the red pic + the threshold
function redthreshold(){
    
    var redImg = createImage(thresholdredimg.width, thresholdredimg.height);
    redImg.loadPixels();
    
    thresholdredimg.loadPixels();
    
    for(var y=0;y<thresholdredimg.height;y++){
        for(var x=0;x<thresholdredimg.width;x++){
            
            var pixelIndex = ((thresholdredimg.width * y) + x)*4;
            var pixelRed = thresholdredimg.pixels[pixelIndex + 0];
            var pixelGreen = thresholdredimg.pixels[pixelIndex + 1];
            var pixelBlue = thresholdredimg.pixels[pixelIndex + 2];
       
            pixelRed = constrain(pixelRed,0,255);
            pixelGreen = constrain(pixelGreen,0,255);
            pixelBlue = constrain(pixelBlue,0,255);
            
            //modifies the value of red by the threshold.
            if(redSlider.value()>pixelRed){
                pixelRed = 0;
            }
            redImg.pixels[pixelIndex+0] = pixelRed;
            redImg.pixels[pixelIndex+1] = 0;
            redImg.pixels[pixelIndex+2] = 0;
            redImg.pixels[pixelIndex+3] = 255;
            
            
        }
    }
    redImg.updatePixels();

    
    image(redImg,438,410+spacing,160,120);
    
}

//for green pic + threshold
function greenthreshold(){
    
    var greenImg = createImage(thresholdgreenimg.width, thresholdgreenimg.height);
    greenImg.loadPixels();
    
    thresholdgreenimg.loadPixels();
    
    for(var y=0;y<thresholdgreenimg.height;y++){
        for(var x=0;x<thresholdgreenimg.width;x++){
            
            var pixelIndex = ((thresholdgreenimg.width * y) + x)*4;
            var pixelRed = thresholdgreenimg.pixels[pixelIndex + 0];
            var pixelGreen = thresholdgreenimg.pixels[pixelIndex + 1];
            var pixelBlue = thresholdgreenimg.pixels[pixelIndex + 2];
       
            pixelRed = constrain(pixelRed,0,255);
            pixelGreen = constrain(pixelGreen,0,255);
            pixelBlue = constrain(pixelBlue,0,255);
            
            //modifies the value of green by the threshold.
            if(greenSlider.value()>pixelGreen){
                pixelGreen = 0;
            }
            greenImg.pixels[pixelIndex+0] = 0;
            greenImg.pixels[pixelIndex+1] = pixelGreen;
            greenImg.pixels[pixelIndex+2] = 0;
            greenImg.pixels[pixelIndex+3] = 255;
            
            
        }
    }
    greenImg.updatePixels();

    
    image(greenImg,620,410+spacing,160,120);
}

//blue picture + threshold
function bluethreshold(){
    
    var blueImg = createImage(thresholdblueimg.width, thresholdblueimg.height);
    blueImg.loadPixels();
    
    thresholdblueimg.loadPixels();
    
    for(var y=0;y<thresholdblueimg.height;y++){
        for(var x=0;x<thresholdblueimg.width;x++){
            
            var pixelIndex = ((thresholdblueimg.width * y) + x)*4;
            var pixelRed = thresholdblueimg.pixels[pixelIndex + 0];
            var pixelGreen = thresholdblueimg.pixels[pixelIndex + 1];
            var pixelBlue = thresholdblueimg.pixels[pixelIndex + 2];
       
            pixelRed = constrain(pixelRed,0,255);
            pixelGreen = constrain(pixelGreen,0,255);
            pixelBlue = constrain(pixelBlue,0,255);
            
            //modifies the value of blue by threshold
            if(blueSlider.value()>pixelBlue){
                pixelBlue = 0;
            }
            blueImg.pixels[pixelIndex+0] = 0;
            blueImg.pixels[pixelIndex+1] = 0;
            blueImg.pixels[pixelIndex+2] = pixelBlue;
            blueImg.pixels[pixelIndex+3] = 255;
            
            
        }
    }
    blueImg.updatePixels();

    
    image(blueImg,800,410+spacing,160,120);
}

//hsv image
function rgbToHSV(){
   var hsvimg = createImage(rgbconversionimg.width, rgbconversionimg.height);
    hsvimg.loadPixels();
    
    
    rgbconversionimg.loadPixels();
    
    for(var y=0;y<rgbconversionimg.height;y++){
        for(var x=0;x<rgbconversionimg.width;x++){
            
            var pixelIndex = ((rgbconversionimg.width * y) + x)*4;
            var pixelRed = rgbconversionimg.pixels[pixelIndex + 0];
            var pixelGreen = rgbconversionimg.pixels[pixelIndex + 1];
            var pixelBlue = rgbconversionimg.pixels[pixelIndex + 2];
            
            var red = (pixelRed/255)
            var green = (pixelGreen/255)
            var blue = (pixelBlue/255)

            var Minimum = min(red, green, blue )    
            var Maximum = max(red, green, blue )    
            del_Max = Maximum - Minimum             

            V = Maximum

            if (del_Max == 0)                     
            {
                H = 0
                S = 0
            }
            else                                    
            {
               S = del_Max/Maximum

               del_R = (((Maximum - red)/6) + (del_Max / 2))/del_Max
               del_G = (((Maximum - green)/6) + (del_Max / 2))/del_Max
               del_B = (((Maximum - blue)/6) + (del_Max / 2))/del_Max

               if (red == Maximum) {
                   H = del_B - del_G
               }
               else if (green == Maximum) {
                   H = (1 / 3) + del_R - del_B
               }
               else if (blue == Maximum) {
                   H = (2 / 3) + del_G - del_R
                }

                if (H < 0) {
                    H += 1
                }
                if (H > 1){ 
                    H -= 1
                }
            }
       
   
            
            hsvimg.pixels[pixelIndex+0] = H * 255;
            hsvimg.pixels[pixelIndex+1] = S * 255;
            hsvimg.pixels[pixelIndex+2] = V * 255;
            hsvimg.pixels[pixelIndex+3] = 255;
            
        }
    }
    
   
    hsvimg.updatePixels();
    

    image(hsvimg,620,600+spacing,160,120);

}

// YCBCR image
function rgbToYCBCR(){
    var imgforycbcr = createImage(ycbcrimg.width, ycbcrimg.height);
    imgforycbcr.loadPixels();
    
    
    ycbcrimg.loadPixels();
    
    for(var y=0;y<ycbcrimg.height;y++){
        for(var x=0;x<ycbcrimg.width;x++){
            
            var pixelIndex = ((ycbcrimg.width * y) + x)*4;
            var pixelRed = ycbcrimg.pixels[pixelIndex + 0];
            var pixelGreen = ycbcrimg.pixels[pixelIndex + 1];
            var pixelBlue = ycbcrimg.pixels[pixelIndex + 2];
            
            var Y = (0.299 * pixelRed + 0.57 * pixelGreen + 0.114 * pixelBlue);
            
            var Cb = (-0.169 * pixelRed - 0.331 * pixelGreen + 0.500 * pixelBlue);
            
            var Cr = (0.500 * pixelRed - 0.419 * pixelGreen - 0.081 * pixelBlue);
   
            
            imgforycbcr.pixels[pixelIndex+0] = Y;
            imgforycbcr.pixels[pixelIndex+1] = Cb+128;
            imgforycbcr.pixels[pixelIndex+2] = Cr+128;
            imgforycbcr.pixels[pixelIndex+3] = 255;
            
        }
    }
    
   
    imgforycbcr.updatePixels();
    

    image(imgforycbcr,800,600+spacing,160,120);

    
}

//HSI image
function rgbtoHSI(){
    var imgforHSI = createImage(hsiimg.width, hsiimg.height);
    imgforHSI.loadPixels();
    
    
    hsiimg.loadPixels();
    
    for(var y=0;y<hsiimg.height;y++){
        for(var x=0;x<hsiimg.width;x++){
            
            var pixelIndex = ((hsiimg.width * y) + x)*4;
            var pixelRed = hsiimg.pixels[pixelIndex + 0];
            var pixelGreen = hsiimg.pixels[pixelIndex + 1];
            var pixelBlue = hsiimg.pixels[pixelIndex + 2];
            
            
            let red = pixelRed / 255;
            let green = pixelGreen / 255;
            let blue = pixelBlue / 255;

        // Calculate intensity
            let intensity = (red + green + blue) / 3;

        // Calculate saturation 
            let minColor = Math.min(red, green, blue);
            let saturation = 1 - (3 * minColor / (red + green + blue));

        // Calculate hue
            let hue;
            if (saturation == 0) {
                hue = 0; 
            } else {
                hue = Math.acos((0.5 * ((red - green) + (red - blue))) / Math.sqrt((red - green) ** 2 + (red - blue) * (green - blue))) / (2 * Math.PI);

            if (blue <= green) {
              hue = 1 - hue;
            }
          }

        // Converting hue to degrees
            hue = hue * 360;
            
            imgforHSI.pixels[pixelIndex+0] = hue;
            imgforHSI.pixels[pixelIndex+1] = saturation;
            imgforHSI.pixels[pixelIndex+2] = intensity;
            imgforHSI.pixels[pixelIndex+3] = 255;
            
        }
    }
    
   
    imgforHSI.updatePixels()
    

    image(imgforHSI,20,470,160,120);
}

//CMYK image
function rgbtoCMYK(){
     var imgforCMYK = createImage(cmykimg.width, cmykimg.height);
    imgforCMYK.loadPixels();
    
    
    cmykimg.loadPixels();
    
    for(var b=0;b<cmykimg.height;b++){
        for(var a=0;a<cmykimg.width;a++){
            
            var pixelIndex = ((cmykimg.width * b) + a)*4;
            var pixelRed = cmykimg.pixels[pixelIndex + 0];
            var pixelGreen = cmykimg.pixels[pixelIndex + 1];
            var pixelBlue = cmykimg.pixels[pixelIndex + 2];
            
            
            let red = pixelRed / 255;
            let green = pixelGreen / 255;
            let blue = pixelBlue / 255;


            // Calculate the black component
            let k = 1 - Math.max(red, green, blue);

          // Calculate the CMY components
            let c = (1 - red - k) / (1 - k);
            let m = (1 - green - k) / (1 - k);
            let y = (1 - blue - k) / (1 - k);
            
            imgforCMYK.pixels[pixelIndex+0] = c*255;
            imgforCMYK.pixels[pixelIndex+1] = m*255;
            imgforCMYK.pixels[pixelIndex+2] = y*255;
            imgforCMYK.pixels[pixelIndex+3] = 255;
            
        }
    }
    
   
    imgforCMYK.updatePixels()
    

    image(imgforCMYK,200,470,160,120);
}

//detecting the face for the face detect picture
function detectface(){
    
    image(imgforfacedetection,438,790+spacing,160,120); 
    faces = detector.detect(normalimage.canvas);
    
        strokeWeight(2);
        stroke(0);
        noFill();

        for (var i=0; i<faces.length; i++){
            var face=faces[i];
            if (face[4] > 4){
                var facex = face[0]+438;
                var facey = face[1]+(790+spacing);
                var facez = face[3]
                rect(facex, facey, face[2], facez);
                if (keyCode === LEFT_ARROW) {
                    facedetecthsv(facex, facey, face[2], facez)
                } if(keyCode === UP_ARROW){
                    facedetectblur(facex, facey, face[2], facez);
                }if(keyCode == RIGHT_ARROW){
                    facedetectgreyscale(facex, facey, face[2], facez);
                }if(keyCode == DOWN_ARROW){
                    facedetectpixels(facex, facey, face[2], facez);
                }if(keyCode == ENTER){
                    faceputglasses(facex, facey, face[2], facez);
                }
               
            }
        }
    
      
}

//greyscale on detected face
function facedetectgreyscale(x,y,w,h){
    detectforface = get(x,y,w,h);
    
    detectforface.loadPixels();
    for(var i=0;i<detectforface.height;i++){
        for(var j=0;j<detectforface.width;j++){

            var pixelIndex = ((detectforface.width * j) + i)*4;
            var pixelRed = detectforface.pixels[pixelIndex + 0];
            var pixelGreen = detectforface.pixels[pixelIndex + 1];
            var pixelBlue = detectforface.pixels[pixelIndex + 2];
            var pixelAlpha = detectforface.pixels[pixelIndex + 3];
            var ave = (pixelRed + pixelGreen + pixelBlue)/3;
            
            ave = ave * 1.003;
            
            
            detectforface.pixels[pixelIndex+0] = ave;
            detectforface.pixels[pixelIndex+1] = ave;
            detectforface.pixels[pixelIndex+2] = ave;
            
        }
    }
    detectforface.updatePixels();   
    image(detectforface,x,y,w,h)
}

//blur on detected face
function facedetectblur(x,y,w,h){
    detectforface2 = get(x,y,w,h);
    
    
    detectforface2.loadPixels();
    var matrix = getSimpleBlurKernel(12);
    
    for(var k=0;k<detectforface2.width;k++){
        for(var l=0;l<detectforface2.height;l++){     
            var pixelIndex = ((detectforface2.width * l) + k)*4;
            var r = detectforface2.pixels[pixelIndex+0];
            //calculate the convolution value for that pixel
            var c = convolution(k,l,matrix,detectforface2);
            //update each pixel with new RGB value
            detectforface2.pixels[pixelIndex+0] = c[0];
            detectforface2.pixels[pixelIndex+1] = c[1];
            detectforface2.pixels[pixelIndex+2] = c[2];
        }
    }
    detectforface2.updatePixels();
    image(detectforface2,x,y,w,h)
}

//hsv on detected face
function facedetecthsv(x,y,w,h){
    detectforface3 = get(x,y,w,h);
    
    
    detectforface3.loadPixels();
    
    for(var b=0;b<detectforface3.height;b++){
        for(var a=0;a<detectforface3.width;a++){
            
            var pixelIndex = ((detectforface3.width * b) + a)*4;
            var pixelRed = detectforface3.pixels[pixelIndex + 0];
            var pixelGreen = detectforface3.pixels[pixelIndex + 1];
            var pixelBlue = detectforface3.pixels[pixelIndex + 2];
            
            var red = (pixelRed/255)
            var green = (pixelGreen/255)
            var blue = (pixelBlue/255)

            var Minimum = min(red, green, blue )    
            var Maximum = max(red, green, blue )    
            del_Max = Maximum - Minimum             

            V = Maximum

            if (del_Max == 0)                     
            {
                H = 0
                S = 0
            }
            else                                    
            {
               S = del_Max/Maximum

               del_R = (((Maximum - red)/6) + (del_Max / 2))/del_Max
               del_G = (((Maximum - green)/6) + (del_Max / 2))/del_Max
               del_B = (((Maximum - blue)/6) + (del_Max / 2))/del_Max

               if (red == Maximum) {
                   H = del_B - del_G
               }
               else if (green == Maximum) {
                   H = (1 / 3) + del_R - del_B
               }
               else if (blue == Maximum) {
                   H = (2 / 3) + del_G - del_R
                }

                if (H < 0) {
                    H += 1
                }
                if (H > 1){ 
                    H -= 1
                }
            }
       
            
            detectforface3.pixels[pixelIndex+0] = H * 255;
            detectforface3.pixels[pixelIndex+1] = S * 255;
            detectforface3.pixels[pixelIndex+2] = V * 255;
            detectforface3.pixels[pixelIndex+3] = 255;
            
        
    }
    
    
    detectforface3.updatePixels();
    image(detectforface3,x,y,w,h)
    }
}

//pixelate the detected face
function facedetectpixels(x,y,w,h){
    detectforface4 = get(x,y,w,h);
    var pixelatedSize = 5;
    detectforface4.loadPixels();
    
    //greyscale
    for(var i=0;i<detectforface4.height;i++){
        for(var j=0;j<detectforface4.width;j++){

            var pixelIndex = ((detectforface4.width * j) + i)*4;
            var pixelRed = detectforface4.pixels[pixelIndex + 0];
            var pixelGreen = detectforface4.pixels[pixelIndex + 1];
            var pixelBlue = detectforface4.pixels[pixelIndex + 2];
            var pixelAlpha = detectforface4.pixels[pixelIndex + 3];
            var ave = (pixelRed + pixelGreen + pixelBlue)/3;
            
            ave = ave * 1.003;
            
            
            detectforface4.pixels[pixelIndex+0] = ave;
            detectforface4.pixels[pixelIndex+1] = ave;
            detectforface4.pixels[pixelIndex+2] = ave;
            
        }
    }
    
    //process block by block
    for(var b=0;b<detectforface4.height;b+=pixelatedSize){
        for(var a=0;a<detectforface4.width;a+=pixelatedSize){

            var sumRed = 0;
            var sumGreen = 0;
            var sumBlue = 0;

            
            //get the sum of RGB of that block
            for(var i=0;i<pixelatedSize;i++){
                for(var j=0;j<pixelatedSize;j++){
                    var pixelIndex = ((detectforface4.width * (b+j)) + (a+i))*4;
                    var pixelRed = detectforface4.pixels[pixelIndex + 0];
                    var pixelGreen = detectforface4.pixels[pixelIndex + 1];
                    var pixelBlue = detectforface4.pixels[pixelIndex + 2];
                    sumRed+=pixelRed;
                    sumGreen+=pixelGreen;
                    sumBlue+=pixelBlue;
                }
            }
            //calcualte the ave of RGB of that block
            var aveRed = sumRed/(pixelatedSize*pixelatedSize);
            var aveGreen = sumGreen/(pixelatedSize*pixelatedSize);
            var aveBlue = sumBlue/(pixelatedSize*pixelatedSize);
            
            //paint the block with the ave RGB value
            for(var i=0;i<pixelatedSize;i++){
                for(var j=0;j<pixelatedSize;j++){
                    var pixelIndex = ((detectforface4.width * (b+j)) + (a+i))*4;
                    detectforface4.pixels[pixelIndex + 0] = aveRed;
                    detectforface4.pixels[pixelIndex + 1] = aveGreen;
                    detectforface4.pixels[pixelIndex + 2] = aveBlue;
                }
            }
        }
    }
    detectforface4.updatePixels();
    image(detectforface4,x,y,w,h);
}

//sunglasses effect on detected face
function faceputglasses(x,y,w,h){
    detectforface5 = get(x,y,w,h);
    
    detectforface5.loadPixels()
    
    for(var i=0;i<detectforface5.height;i++){
        for(var j=0;j<detectforface5.width;j++){

            var pixelIndex = ((detectforface5.width * j) + i)*4;
            var pixelRed = detectforface5.pixels[pixelIndex + 0];
            var pixelGreen = detectforface5.pixels[pixelIndex + 1];
            var pixelBlue = detectforface5.pixels[pixelIndex + 2];
            var pixelAlpha = detectforface5.pixels[pixelIndex + 3];
            var ave = (pixelRed + pixelGreen + pixelBlue)/3;
            
            ave = ave * 1.003;
            
            
            //set RGB to ave value
            detectforface5.pixels[pixelIndex+0] = ave;
            detectforface5.pixels[pixelIndex+1] = ave;
            detectforface5.pixels[pixelIndex+2] = ave;
            
        }
    }
    detectforface5.updatePixels();   
    image(detectforface5,x,y,w,h)
    image(sunglasses,x-2,y+7,60,20)
    image(chain,x-2,y+50,60,40)
}

//hsv image + threshold
function hsvthreshold(){
    var hsvthresholdimg = createImage(gethsvthreshold.width, gethsvthreshold.height);
    hsvthresholdimg.loadPixels();
    
    gethsvthreshold.loadPixels();
    
    for(var y=0;y<gethsvthreshold.height;y++){
        for(var x=0;x<gethsvthreshold.width;x++){
            
            var pixelIndex = ((gethsvthreshold.width * y) + x)*4;
            var pixelRed = gethsvthreshold.pixels[pixelIndex + 0];
            var pixelGreen = gethsvthreshold.pixels[pixelIndex + 1];
            var pixelBlue = gethsvthreshold.pixels[pixelIndex + 2];
            
            var red = (pixelRed/255)
            var green = (pixelGreen/255)
            var blue = (pixelBlue/255)

            var Minimum = min(red, green, blue )    
            var Maximum = max(red, green, blue )    
            del_Max = Maximum - Minimum             

            V = Maximum

            if (del_Max == 0)                     
            {
                H = 0
                S = 0
            }
            else                                    
            {
               S = del_Max/Maximum

               del_R = (((Maximum - red)/6) + (del_Max / 2))/del_Max
               del_G = (((Maximum - green)/6) + (del_Max / 2))/del_Max
               del_B = (((Maximum - blue)/6) + (del_Max / 2))/del_Max

               if (red == Maximum) {
                   H = del_B - del_G
               }
               else if (green == Maximum) {
                   H = (1 / 3) + del_R - del_B
               }
               else if (blue == Maximum) {
                   H = (2 / 3) + del_G - del_R
                }

                if (H < 0) {
                    H += 1
                }
                if (H > 1){ 
                    H -= 1
                }
            }
       
            if(hsvSlider.value()>(H * 255)){
                H = 0;
                S = 0;
                V = 0;
            }
   
            
            hsvthresholdimg.pixels[pixelIndex+0] = H * 255;
            hsvthresholdimg.pixels[pixelIndex+1] = S * 255;
            hsvthresholdimg.pixels[pixelIndex+2] = V * 255;
            hsvthresholdimg.pixels[pixelIndex+3] = 255;
            
        
    }
    
   
    hsvthresholdimg.updatePixels();
    

    image(hsvthresholdimg,620,790+spacing,160,120);

}
}

//ycbcr image + threshold
function ycbcrthreshold(){
    var ycbcrthresholdimg = createImage(getycbcrthreshold.width, getycbcrthreshold.height);
    ycbcrthresholdimg.loadPixels();
    
    
    getycbcrthreshold.loadPixels();
    
    for(var y=0;y<getycbcrthreshold.height;y++){
        for(var x=0;x<getycbcrthreshold.width;x++){
            
            var pixelIndex = ((getycbcrthreshold.width * y) + x)*4;
            var pixelRed = getycbcrthreshold.pixels[pixelIndex + 0];
            var pixelGreen = getycbcrthreshold.pixels[pixelIndex + 1];
            var pixelBlue = getycbcrthreshold.pixels[pixelIndex + 2];
            
            var Y = 0.299 * pixelRed + 0.57 * pixelGreen + 0.114 * pixelBlue;
            
            var Cb = -0.169 * pixelRed - 0.331 * pixelGreen + 0.500 * pixelBlue;
            
            var Cr = 0.500 * pixelRed - 0.419 * pixelGreen - 0.081 * pixelBlue
            
            
            if(ycbcrSlider.value()>Y){
                Y = 0;
                Cb = 0;
                Cr = 0;
            }
            
            ycbcrthresholdimg.pixels[pixelIndex+0] = Y;
            ycbcrthresholdimg.pixels[pixelIndex+1] = Cb+128;
            ycbcrthresholdimg.pixels[pixelIndex+2] = Cr+128;
            ycbcrthresholdimg.pixels[pixelIndex+3] = 255;
            
        }
    }
    
   
    ycbcrthresholdimg.updatePixels();
    

    image(ycbcrthresholdimg,800,790+spacing,160,120);

}

//for blur function
function getGaussianKernel(size, sigma) {
  let kernel = [];
  let sum = 0;

  for (let i = 0; i < size; i++) {
    kernel[i] = [];
    for (let j = 0; j < size; j++) {
      let x = i - Math.floor(size / 2);
      let y = j - Math.floor(size / 2);
      kernel[i][j] = Math.exp(-(x * x + y * y) / (2 * sigma * sigma)) / (2 * Math.PI * sigma * sigma);
      sum += kernel[i][j];
    }
  }

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      kernel[i][j] /= sum;
    }
  }

  return kernel;
}

//for simple averaging or blurring operation.
function getSimpleBlurKernel(size){
    var m = [];
    for(var i=0;i<size;i++){
        var n = [];
        for(var j=0;j<size;j++){
            n.push(1/(size*size));
        }
        m.push(n);
    }
    return m;
}

function convolution(x, y, matrix, img) {
    var matrixSize = matrix.length;
    var totalRed = 0.0;
    var totalGreen = 0.0;
    var totalBlue = 0.0;
    var offset = floor(matrixSize / 2);

    // convolution matrix loop
    for (var i = 0; i < matrixSize; i++) {
        for (var j = 0; j < matrixSize; j++) {
           
            var xloc = x + i - offset;
            var yloc = y + j - offset;
            var index = (xloc + img.width * yloc) * 4;
            
            index = constrain(index, 0, img.pixels.length - 1);

            
            totalRed += img.pixels[index + 0] * matrix[i][j];
            totalGreen += img.pixels[index + 1] * matrix[i][j];
            totalBlue += img.pixels[index + 2] * matrix[i][j];
        }
    }
    // return the new color as an array
    return [totalRed, totalGreen, totalBlue];
}


 