var a = gsap.timeline({
    scrollTrigger: {
        trigger: ".one",
        start: "0% 100%",
        end: "51% 50%",
        
        scrub: true
    }
})
a.to("#fanta", {
    top: "102%",
    left: "-7%",
    zIndex: "2"
}, 'o')
a.to("#orange-cut", {
    top: "140%",
    left: "14%",
    zIndex: "1"
}, 'o')
a.to("#orange", {
    top: "152%",
    right: "10%",
    rotation: "360",
    height: "45%",
    
},'o')
a.to("#leaf", {
    top: "100%",
    zIndex: "3",
    left: "86%",
    rotation: "360deg",
    height: "30%"
},'o')
a.to("#leaf2", {
    top: "100%",
    right: "85%",
    rotation: "340deg",
    height: "30%",
    zIndex: "3"
},'o')




var b=gsap.timeline({
    scrollTrigger: {
        trigger: ".two",
        start: "0% 100%",
        end: "51% 50%",
        
        scrub: true
    }
})

b.to("#fanta",{
    top: "200%",
    left: "24%",
    height: "80vh"

},'a')
b.to("#orange-cut",{
    top: "184%",
    left: "37%",
    height:  "55vh"
},'a')