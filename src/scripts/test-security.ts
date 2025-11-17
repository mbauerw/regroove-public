import { runAllTests } from "@/lib/testDb"

runAllTests()
  .then(() => {
    console.log('\nTests completed')
    process.exit(0)
  })
  .catch((error) => {
    console.error('Test execution failed:', error)
    process.exit(1)
  })