let dodgeCount = 0;
const maxDodges = 5;

function nextQuestion(n){
  document.querySelector(`#q${n}`).classList.remove("active");

  if(n < 3){
    document.querySelector(`#q${n+1}`).classList.add("active");
  } else {
    document.querySelector("#final").classList.add("active");
    createHearts();
  }
}

function dodgeNo(btn){
  if(dodgeCount < maxDodges){
    btn.style.transform =
      `translate(${Math.random()*200-100}px, ${Math.random()*120-60}px)`;
    dodgeCount++;
  }
}

function handleNo(){
  if(dodgeCount >= maxDodges){
    document.querySelectorAll(".question")
      .forEach(q=>q.classList.remove("active"));

    document.querySelector("#rejected").classList.add("active");

    document.querySelector(".heart").style.display="none";
    document.querySelector(".broken-heart").style.display="block";
  }
}

function resetQuestions(){
  document.querySelectorAll(".question")
    .forEach(q=>q.classList.remove("active"));

  document.querySelector("#q1").classList.add("active");

  document.querySelector(".heart").style.display="block";
  document.querySelector(".broken-heart").style.display="none";

  document.querySelectorAll(".btn.no")
    .forEach(b=>b.style.transform="none");

  dodgeCount=0;
  document.querySelector(".floating-hearts").innerHTML="";
}

function createHearts(){
  const container=document.querySelector(".floating-hearts");

  for(let i=0;i<18;i++){
    const heart=document.createElement("div");
    heart.innerHTML="❤️";
    heart.style.position="absolute";
    heart.style.left=Math.random()*100+"%";
    heart.style.bottom="-20px";
    heart.style.fontSize="20px";
    heart.style.animation=`float ${3+Math.random()*2}s linear infinite`;
    container.appendChild(heart);

    setTimeout(()=>heart.remove(),5000);
  }
}
