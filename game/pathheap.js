// Maintain the lowest-cost open route frontier in a binary heap.
class PathHeap{
 constructor(){this.items=[]}
 push(item){
  const a=this.items;let i=a.length;a.push(item)
  while(i){const p=(i-1)>>1;if(a[p].score<=item.score)break;a[i]=a[p];i=p}
  a[i]=item
 }
 pop(){
  const a=this.items,first=a[0],last=a.pop()
  if(a.length){
   let i=0
   while(i*2+1<a.length){
    let j=i*2+1
    if(j+1<a.length&&a[j+1].score<a[j].score)j++
    if(a[j].score>=last.score)break
    a[i]=a[j];i=j
   }
   a[i]=last
  }
  return first
 }
 get length(){return this.items.length}
}
