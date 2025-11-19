//slider*************//
const rightbtn = document.querySelector('.fa-solid.fa-chevron-right')
const leftbtn = document.querySelector('.fa-solid.fa-chevron-left')
const imgNuber =document.querySelectorAll('.slider-content-left-top img')
 console.log(rightbtn)
let index=0 //img htai

rightbtn.addEventListener("click", function() { 
  index= index+1 
  if(index>imgNuber.length-1){
    index=0
  }
  document.querySelector(".slider-content-left-top").style.right = index *100+"%"
})

leftbtn.addEventListener("click", function() {
  index=index-1
  if(index<=0){
  index=imgNuber.length-1
}
  document.querySelector(".slider-content-left-top").style.right = index *100+"%" 
})  
//sliderr =============-----
const imgNuberLi =document.querySelectorAll('.slider-content-left-bottom li')
//console.log(imgNuberLi)
imgNuberLi.forEach(function(image, index) {   //lặpthe
  image.addEventListener("click",function(){
    removeactive()            
    document.querySelector(".slider-content-left-top").style.right = index  *100+"%"
    image.classList.add("active")
  })
})
var autoSlideInterval;
function removeactive() { 
  let imgactive = document.querySelector('.active')
  imgactive.classList.remove("active")
}
//sliderrr1111ds1da1s1d22222
function imgAuto(){ 
  index= index+1 
  if(index>imgNuber.length-1){
    index=0
  }
  removeactive()
  document.querySelector(".slider-content-left-top").style.right = index  *100+"%"
  imgNuberLi[index].classList.add("active")
  //console.log(index)
}
setInterval(imgAuto, 3000)
//xung đột login
function removeactive() {
  console.log("imgAuto function called");
}
// Lưu trữ ID của setInterval
var intervalId = setInterval(removeactive());

// Hàm toggleActiveLogin
function toggleActiveLogin() {
  var loginContainer = document.getElementById("loginContainer");
  loginContainer.classList.toggle("active");
  // Kiểm tra nếu phần tử có class 'active', dừng setInterval
}
function toggleActivepay() {
  var loginContainer = document.getElementById("paycontainer");
  loginContainer.classList.toggle("active");
}
// Thêm sự kiện click vào loginContainer



     
     // Kiểm tra kích thước màn hình và thực hiện hành động tương ứng
     function handleResponsive() {
       // Lấy chiều rộng của cửa sổ trình duyệt
       const windowWidth = window.innerWidth;
       if (windowWidth <= 320){
         // Thực hiện các hành động responsive cho dien thoai
         console.log("Responsive cho dien thoai");
       }else{
         // Thực hiện các hành động responsive cho máy tính
         console.log("Responsive cho máy tính bảng");
       }
       if (windowWidth <= 425) {
        // Thực hiện các hành động responsive cho dien thoai
        console.log("Responsive cho dien thoai");
      } else {
        // Thực hiện các hành động responsive cho máy tính
        console.log("Responsive cho máy tính bảng");
      }
       // Nếu chiều rộng nhỏ hơn hoặc bằng 768px (kích thước của máy tính bảng)
       if (windowWidth <= 768) {
         // Thực hiện các hành động responsive cho máy tính bảng
         console.log("Responsive cho máy tính bảng");
       } else {
         // Thực hiện các hành động responsive cho máy tính
         console.log("Responsive cho máy tính");
       }
     }
     
     // Gọi hàm handleResponsive khi trang được tải và khi kích thước của cửa sổ thay đổi
     window.addEventListener('DOMContentLoaded', handleResponsive);
     window.addEventListener('resize', handleResponsive);
 
    
/*----------------------daylagiohang cua trang ------------------------- */
const btn = document.querySelectorAll("button")
//console.log(btn)
btn.forEach(function(button,index){         //themsknut
  button.addEventListener("click",function(event){{ 
    var btnItem = event.target                        //ptunut
    var product = btnItem.parentElement               //chacuanut
    var productImg = product.querySelector("img").src  
    var productName = product.querySelector("H1").innerText 
    var productPrice = product.querySelector("span").innerText
    //console.log(produc,productImg,productName)
    addcart(productPrice,productImg,productName)
}})
})
function addcart(productPrice,productImg,productName){ 
  var addtr = document.createElement("tr")              //taoptumoi
  var cartItem=document.querySelectorAll("tbody tr")//các hang
  for(var i = 0;i<cartItem.length;i++){
    var productT=document.querySelectorAll(".title")
    if(productT[i].innerHTML==productName){

      alert("Sản phẩm của bạn đã có trong giỏ hàng")
      return
    }
  }
//nd hàng mới 
  var trcontent = '<tr><td style="display: flex;align-items: center;"><img style="width: 70px;" src="'+productImg+'" alt=""><span class="title">'+productName+'</span></td>'+
  '<td><p><span class="prices">'+productPrice+'</span><sup>đ</sup></p></td><td><input style="width: 30px; outline: none;" type="number" value="1" min="1"></td><td style="cursor: pointer;"><span class="cart-delete">Xóa</span></td></tr>'
  addtr.innerHTML = trcontent
  var cartTable= document.querySelector("tbody")
  //console.log(addcart)
  cartTable.append(addtr)
  carttotal()
  deleteCart()
}
//            totalprice---------------------------
function carttotal(){ 
  var cartItem = document.querySelectorAll("tbody tr")
  var totalC=0
  //console.log(cartItem) 
  for(var i = 0;i<cartItem.length;i++){

    var inputValue=cartItem[i].querySelector("input").value //sl spham
    //console.log(inputValue)
    var productPrice= cartItem[i].querySelector(".prices").innerHTML
    //console.log(productPrice) 
    totalA = inputValue*productPrice*1000
   // totalB =totalA
   totalC =totalC + totalA          
   //totalD = totalC.toLocaleString('de-DE')
  }
  var cartTotalA = document.querySelector(".price-total span")
  var cartPrice = document.querySelector(".cart-icon span")
  cartTotalA.innerHTML= totalC.toLocaleString('de-DE') //update nd sum 
  cartPrice.innerHTML= totalC.toLocaleString('de-DE')
  //console.log(cartTotalA)
  inputchange()
}

//-------------------delete cart---------------
function deleteCart() { 
  var cartItem = document.querySelectorAll("tbody tr")
  for(var i = 0;i<cartItem.length;i++){
    var productT=document.querySelectorAll(".cart-delete")
    productT[i].addEventListener("click",function(event){   // sk nut xoa
      var cartDelete = event.target           //layptunut
      var cartItemR = cartDelete.parentElement.parentElement    
      cartItemR.remove()            
      carttotal()                   //sumxoa
    })
  }
}
function inputchange(){ 
  var cartItem = document.querySelectorAll("tbody tr")
  for(var i = 0;i<cartItem.length;i++){
    var inputValue=cartItem[i].querySelector("input")//nhapsolg
    inputValue.addEventListener("change",function(){
      carttotal()
    })      
  }
}
const cartbtn=document.querySelector(".fa-square-xmark")
const cartshow=document.querySelector(".fa-cart-shopping")
cartshow.addEventListener("click",function(){
  console.log(cartshow)
  document.querySelector(".cart").style.right="0"
})
cartbtn.addEventListener("click",function(){
  console.log(cartshow)
  document.querySelector(".cart").style.right="-100%"
})

/*=====================thanh toán */
document.getElementById("buttondon").addEventListener("click", function() {
  alert("Chúc mừng bạn đã chốt đơn thành công !");
  alert("Vui lòng nhập thông tin nhận hàng để hoàn tất đặt hàng !");
  window.location.href="Thongtindathang.html"
});
//đăng nhập 
// form đăng nhập có tài khoản

// Sử dụng hàm toggleActive để thêm hoặc loại bỏ thuộc tính active

//=================test đăng nhập----------------------------

const inputUsername = document.querySelector(".input-login-username");
const inputPassword = document.querySelector(".input-login-password");
const btnLogin = document.querySelector(".login__signInButton");
const usernameDisplay = document.querySelector(".username-display");


btnLogin.addEventListener("click", (e) => {
  e.preventDefault();
  if (inputUsername.value === "" || inputPassword.value === "") {
    alert("vui lòng không để trống");
  } else {
    const user = JSON.parse(localStorage.getItem(inputUsername.value));
    if (
      user.username === inputUsername.value &&
      user.password === inputPassword.value
    ) {
      alert("Đăng Nhập Thành Công");
      localStorage.setItem("loggedInUser", inputUsername.value);
      window.location.href = "ytb.html";
    } else {
      alert("Đăng Nhập Thất Bại");
      alert("Nếu Chưa Có Tài Khoản Vui Lòng Đăng Ký");
    }
  }
});
//*********************phan dang ky tai khoan**************************************
const inputUsernameRegister = document.querySelector(".input-signup-username");//gtri
const inputPasswordRegister = document.querySelector(".input-signup-password");
const btnRegister = document.querySelector(".signup__signInButton");

// stop e 

btnRegister.addEventListener("click", (e) => {
  e.preventDefault();
  if (
    inputUsernameRegister.value === "" ||
    inputPasswordRegister.value === ""
  ) {
    alert("vui lòng không để trống");
  } else {
    // array user
    const user = {
      username: inputUsernameRegister.value,
      password: inputPasswordRegister.value,
    };
    let json = JSON.stringify(user);
    localStorage.setItem(inputUsernameRegister.value, json);
    alert("Đăng Ký Thành Công");
    //window.location.href = "login.html";
  }
}); 
function displayLoggedInUser() {
  const loggedInUser = localStorage.getItem('loggedInUser');
  if (loggedInUser) {
    usernameDisplay.textContent = loggedInUser;
  }
}

window.onload = displayLoggedInUser;
//===================phần làm mờ ảo đăng nhập
document.addEventListener("DOMContentLoaded", function() {
  const loginContainer = document.querySelector('.login__container');
  const signupContainer = document.querySelector('.signup__container');

  const loginInputs = loginContainer.querySelectorAll('input');
  const signupInputs = signupContainer.querySelectorAll('input');

  loginInputs.forEach(input => {
    input.addEventListener('focus', () => {
      signupContainer.classList.add('dimmed');
    });
    input.addEventListener('blur', () => {
      // Kiểm tra nếu không có input nào đang focus thì bỏ class dimmed
      if (!Array.from(loginInputs).some(i => i === document.activeElement)) {
        signupContainer.classList.remove('dimmed');
      }
    });
  });

  signupInputs.forEach(input => {
    input.addEventListener('focus', () => {
      loginContainer.classList.add('dimmed');
    });
    input.addEventListener('blur', () => {
      // Kiểm tra nếu không có input nào đang focus thì bỏ class dimmed
      if (!Array.from(signupInputs).some(i => i === document.activeElement)) {
        loginContainer.classList.remove('dimmed');
      }
    });
  });
});

/*cuộn trang web đến phầm mà mình click vào*/
document.getElementById('home-link').addEventListener('click', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của liên kết

  // Cuộn đến phần banner
  document.getElementById('banner').scrollIntoView({ 
      behavior: 'smooth' // Cuộn mượt
  });
});
document.getElementById('tintuc1').addEventListener('click', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của liên kết

  // Cuộn đến phần banner
  document.getElementById('news-container').scrollIntoView({ 
      behavior: 'smooth' // Cuộn mượt
  });
});
document.getElementById('home-linkss').addEventListener('click', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của liên kết

  // Cuộn đến phần banner
  document.getElementById('sanpham').scrollIntoView({ 
      behavior: 'smooth' // Cuộn mượt
  });
});

document.getElementById('sanphamcu1').addEventListener('click', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của liên kết

  // Cuộn đến phần banner
  document.getElementById('sanphamcu').scrollIntoView({ 
      behavior: 'smooth' // Cuộn mượt
  });
});
document.getElementById('lienhe1').addEventListener('click', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của liên kết

  // Cuộn đến phần banner
  document.getElementById('lienhe').scrollIntoView({ 
      behavior: 'smooth' // Cuộn mượt
  });
});
document.getElementById('sanphammoi1').addEventListener('click', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của liên kết

  // Cuộn đến phần banner
  document.getElementById('sanphammoi0').scrollIntoView({ 
      behavior: 'smooth' // Cuộn mượt
  });
});
document.getElementById('hinhanh1').addEventListener('click', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của liên kết

  // Cuộn đến phần banner
  document.getElementById('cuahang').scrollIntoView({ 
      behavior: 'smooth' // Cuộn mượt
  });
});

document.getElementById('binhluan1').addEventListener('click', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của liên kết

  // Cuộn đến phần banner
  document.getElementById('binhluan').scrollIntoView({ 
      behavior: 'smooth' // Cuộn mượt
  });
});
document.getElementById('timkiem1').addEventListener('click', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của liên kết

  // Cuộn đến phần banner
  document.getElementById('timkiem').scrollIntoView({ 
      behavior: 'smooth' // Cuộn mượt
  });
});
//==============================tìm kiếm sản phẩm*/// Danh sách sản phẩm mẫu

// ====================thanh toán
document.getElementById('shipping-form').addEventListener('submit', function(event) {
  event.preventDefault(); // Ngăn chặn hành động mặc định của form

  const formData = {
      name: document.getElementById('name').value,
      phone: document.getElementById('phone').value,
      email: document.getElementById('email').value,
      address: document.getElementById('address').value,
      city: document.getElementById('city').value,
      postalCode: document.getElementById('postal-code').value,
      country: document.getElementById('country').value
  };

  console.log('Thông tin nhận hàng:', formData);
  alert("Chúc mừng bạn đã nhập địa chỉ nhận hàng thành công");
  window.location.href="ytb.html"
  // Bạn có thể thêm mã để gửi thông tin này đến server hoặc xử lý tiếp theo ở đây
});



/* phần bình luận khách hàng */
document.addEventListener('DOMContentLoaded', function() {
  const comments = [
      "Đồng hồ rất đẹp và chất lượng. Tôi rất hài lòng với sản phẩm.",
      "Dịch vụ giao hàng nhanh chóng và tận tình. Cảm ơn shop!",
      "Mẫu mã đa dạng, tôi sẽ tiếp tục ủng hộ cửa hàng.",
      "Giá cả hợp lý, chất lượng sản phẩm tốt. Tôi sẽ giới thiệu cho bạn bè.",
      "Sản phẩm đúng như mô tả, rất đáng tiền."
  ];

  const commentList = document.getElementById('comment-list');
  comments.forEach(comment => {
      const newComment = document.createElement('div');
      newComment.classList.add('comment');
      newComment.innerHTML = `<p>${comment}</p>`;
      commentList.appendChild(newComment);
  });
});

document.getElementById('submit-comment').addEventListener('click', function() {
  const commentText = document.getElementById('comment-text').value;
  if (commentText) {
      const commentList = document.getElementById('comment-list');
      const newComment = document.createElement('div');
      newComment.classList.add('comment');
      newComment.innerHTML = `<p>${commentText}</p>`;
      commentList.appendChild(newComment);
      document.getElementById('comment-text').value = '';
      commentList.scrollTop = commentList.scrollHeight;
      alert('Cảm ơn quý khách đã đánh giá cửa hàng ');
  } else {
      alert('Vui lòng nhập bình luận');
  }
});
/* hàm cửa hàng tìm kiếm */
document.getElementById('search-input').addEventListener('input', function(event) {
  const searchQuery = event.target.value.toLowerCase();
  const products = document.querySelectorAll('.products-item');

  products.forEach(function(product) {
      const productName = product.querySelector('h1').textContent.toLowerCase();
      if (productName.includes(searchQuery)) {
          product.style.display = 'block';
      } else {
          product.style.display = 'none';
      }
  });
});

