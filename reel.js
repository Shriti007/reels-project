const reels = [
  {
    username: "john_doe",
    likeCount: 1240,
    isLiked: true,
    commentCount: 86,
    caption: "Morning vibes ✨",
    video: "vid1.mp4",
    userprofile: "https://images.unsplash.com/photo-1581382575275-97901c2635b7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFufGVufDB8fDB8fHww",
    shareCount: 34,
    isFollowed: true
  },
  {
    username: "emma_writes",
    likeCount: 980,
    isLiked: false,
    commentCount: 45,
    caption: "A little poetry for your soul 💭",
    video: "vid2.mp4",
    userprofile: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFufGVufDB8fDB8fHww",
    shareCount: 21,
    isFollowed: false
  },
  {
    username: "tech_guru",
    likeCount: 2140,
    isLiked: true,
    commentCount: 132,
    caption: "Top 3 VS Code shortcuts you should know 🚀",
    video: "vid3.mp4",
    userprofile: "https://images.unsplash.com/photo-1508341591423-4347099e1f19?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dg",
    shareCount: 89,
    isFollowed: true
  },
  {
    username: "travel_with_amy",
    likeCount: 3560,
    isLiked: true,
    commentCount: 210,
    caption: "Sunsets hit different in Bali 🌅",
    video: "vid4.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1670282393309-70fd7f8eb1ef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2lybHxlbnwwfHwwfHx8MA%3D%3D",
    shareCount: 145,
    isFollowed: true
  },
  {
    username: "fit_life",
    likeCount: 1675,
    isLiked: false,
    commentCount: 64,
    caption: "10-minute workout you can do anywhere 💪",
    video: "vid5.mp4",
    userprofile: "https://images.unsplash.com/photo-1631947430066-48c30d57b943?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z2lybHxlbnwwfHwwfHx8MA%3D%3D",
    shareCount: 52,
    isFollowed: false
  },
  {
    username: "foodie_daily",
    likeCount: 2890,
    isLiked: true,
    commentCount: 178,
    caption: "Homemade pasta 🍝 recipe below!",
    video: "vid6.mp4",
    userprofile: "https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdpcmx8ZW58MHx8MHx8fDA%3D",
    shareCount: 97,
    isFollowed: true
  },
  {
    username: "art_by_lisa",
    likeCount: 740,
    isLiked: false,
    commentCount: 29,
    caption: "New sketch, thoughts? 🎨",
    video: "vid7.mp4",
    userprofile: "https://images.unsplash.com/photo-1480429370139-e0132c086e2a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFufGVufDB8fDB8fHww",
    shareCount: 14,
    isFollowed: false
  },
  {
    username: "crypto_nerd",
    likeCount: 4120,
    isLiked: true,
    commentCount: 301,
    caption: "Market update you need to watch 📈",
    video: "vid8.mp4",
    userprofile: "https://images.unsplash.com/photo-1453396450673-3fe83d2db2c4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1hbnxlbnwwfHwwfHx8MA%3D%3D",
    shareCount: 203,
    isFollowed: true
  },
  {
    username: "music_mood",
    likeCount: 1950,
    isLiked: false,
    commentCount: 88,
    caption: "Headphones on 🎧 world off",
    video: "vid9.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1679440415182-c362deb2fd40?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29tZW58ZW58MHx8MHx8fDA%3D",
    shareCount: 61,
    isFollowed: false
  },
  {
    username: "daily_quotes",
    likeCount: 860,
    isLiked: true,
    commentCount: 41,
    caption: "Consistency beats motivation every time.",
    video: "vid10.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1681493353999-a3eea8b95e1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29tZW58ZW58MHx8MHx8fDA%3D",
    shareCount: 27,
    isFollowed: true
  }
];
var allReels = document.querySelector('.allreels')


function addData(){
    var sum = ''
    reels.forEach(function(elem,idx){
        sum = sum+`<div class="reel">
                <video autoplay loop muted src="${elem.video}"></video>
                <div class="bottom">
                <div class="user">
                    <img src="${elem.userprofile}" alt="">
                    <h4>${elem.username}</h4>
                    <button>${elem.isFollowed?'Unfollow':'Follow'}</button>
                </div>
                <h3>${elem.caption}</h3>
            </div>
            <div class="right">
                <div id=${idx} class="like">
                    <h4 class="like-icon icon">${elem.isLiked?'<i class="love ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}</h4>
                    <h6>${elem.likeCount}</h6>
                </div>
                 <div class="comment">
                    <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                    <h6>${elem.commentCount}</h6>
                </div>
                <div class="share">
                    <h4 class="share-icon icon"><h4><i class="ri-send-plane-2-line"></i></h4>
                    <h6>${elem.shareCount}</h6>
                </div>
                <div class="dots">
                    <h4 class="dots icon"><h4><i class="ri-more-2-fill"></i></h4>
                    <h6>60</h6>
                </div>
            </div>
         </div>`
})

allReels.innerHTML = sum 
}

addData()

allReels.addEventListener('click',function(dets){
    if(!reels[dets.target.id].isLiked ){
    reels[dets.target.id].likeCount++
    reels[dets.target.id].isLiked = true
    }else{
        reels[dets.target.id].likeCount--
    reels[dets.target.id].isLiked = false
    }
    addData()
})