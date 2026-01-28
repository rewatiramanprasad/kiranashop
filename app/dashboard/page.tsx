import Container from '@/components/container'
import { dashboardAction } from '@/server/action'
import Link from 'next/link'
import React from 'react'

export const dynamic = 'force-dynamic'
export const fetchCache = 'default-no-store'

async function DashboardPage() {
  interface DashboardActionResponse {
    maxDues: {
      id?: string | undefined
      name: string
    }
    minDues: {
      id?: string | undefined
      name: string
    }
    total: string
  }
  let errorMessage: string | null = null
  let response: DashboardActionResponse | null = null
  try {
    response = await dashboardAction()
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : 'An unexpected error occurred'
    console.error('Error fetching dashboard page:', error)
  }

  const data = [
    { heading: 'Total dues', data: `Rs. ${response!.total}/-` },
    { heading: 'Maximum dues', data: response!.maxDues },
    { heading: 'Minimum dues', data: response!.minDues },
  ]
console.log('Data to be rendered:', data)
  if (errorMessage) {
    return (
      <Container>
        <div className="text-red-500">
          <h1>Error</h1>
          <p>{errorMessage}</p>
        </div>
      </Container>
    )
  }

  return (
    <div className="bg-first min-h-screen ">
      <h1 className=" flex justify-center text-2xl pt-6 font-bold text-second">
        Kirana Shop
      </h1>
      <div>
        {data &&
          data.length > 0 &&
          data.map((item) => {
            const id = typeof item.data !== 'string' ? item.data.id! : ''
            const link = typeof item.data !== 'string' ? `/list/${id}` : '#'
            const value = typeof item.data === 'string' ? item.data : item.data.name
            return (
              <Link key={item.heading} href={link}>
                <div className="flex  flex-col gap-6 justify-center items-center h-38 m-8 bg-third text-first  rounded-lg shadow-md">
                  <h2 className="text-xl font-bold">{item.heading}</h2>
                    <p className="text-lg">{value}</p>
                 
                </div>
              </Link>
            )
          })}
      </div>
    </div>
  )
}

export default DashboardPage
